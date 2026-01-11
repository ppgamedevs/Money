import yfinance as yf
import json
import os
import time

TICKER_FILE = "src/data/bvb_tickers.json"
OUTPUT_FILE = "src/data/bvb_data.json"
METADATA_FILE = "src/data/bvb_metadata.json"

def fetch_data():
    with open(TICKER_FILE, "r") as f:
        tickers = json.load(f)

    # Load Metadata
    metadata = {}
    if os.path.exists(METADATA_FILE):
        with open(METADATA_FILE, "r", encoding='utf-8') as f:
            metadata = json.load(f)

    companies = []
    
    print(f"Fetching data for {len(tickers)} companies...")
    
    # Process in batches to avoid rate limits
    batch_size = 10
    for i in range(0, len(tickers), batch_size):
        batch = tickers[i:i+batch_size]
        try:
            # yfinance allows downloading multiple tickers at once
            tickers_str = " ".join(batch)
            data = yf.Tickers(tickers_str)
            
            for ticker in batch:
                try:
                    info = data.tickers[ticker].info
                    meta = metadata.get(ticker, {})
                    
                    # Skip if no valid data
                    if 'shortName' not in info and 'longName' not in info and not meta:
                        print(f"Skipping {ticker}: No data found")
                        continue

                    # Safe extraction
                    name = info.get('longName') or info.get('shortName') or ticker.replace('.RO', '')
                    price = info.get('currentPrice') or info.get('previousClose')
                    market_cap = info.get('marketCap')
                    currency = info.get('currency', 'RON')
                    
                    # Calculate Market Cap in EUR (Approximate exchange rate if RON)
                    # 1 EUR = ~4.97 RON
                    market_cap_eur = market_cap
                    if currency == 'RON' and market_cap:
                        market_cap_eur = market_cap / 4.97
                    
                    # Estimating valuation for unlisted/small caps
                    if not market_cap_eur and meta.get('revenue'):
                        market_cap_eur = (meta.get('revenue') / 4.97) * 1.5
                    
                    prev_close = info.get('previousClose')
                    day_change_percent = 0
                    if price and prev_close:
                        day_change_percent = ((price - prev_close) / prev_close) * 100

                    # Use Metadata CUI or Fallback
                    cui = meta.get('cui', 'RO-LISTED')
                    
                    # Use Metadata Website/City if yfinance is empty
                    website = info.get('website') or meta.get('website')
                    city = info.get('city') or meta.get('city')
                    
                    # Logo Logic: Try Clearbit with website, else generic
                    logo_url = None
                    if website:
                         domain = website.replace('https://', '').replace('http://', '').split('/')[0]
                         logo_url = f"https://logo.clearbit.com/{domain}"

                    company = {
                        "id": ticker,
                        "slug": name.lower().replace(' ', '-').replace('.', '-').replace('&', 'and'),
                        "name": name,
                        "stockSymbol": ticker.replace('.RO', ''),
                        "stockPrice": price,
                        "marketCap": market_cap_eur,
                        "dayChangePercent": round(day_change_percent, 2),
                        "currency": currency,
                        "website": website,
                        "city": city,
                        "registrationCode": cui,
                        "latestRevenue": meta.get('revenue') or 0,
                        "employees": meta.get('employees') or 0,
                        "isPublic": True,
                        "logoUrl": logo_url
                    }
                    companies.append(company)
                    print(f"Fetched {ticker}: {name} - Cap: {market_cap_eur}")
                except Exception as e:
                    print(f"Error processing {ticker}: {e}")

        except Exception as e:
            print(f"Error fetching batch {batch}: {e}")
        
        # Be nice to API
        time.sleep(1)

    # Save to JSON
    # Keep companies even if they don't have stockPrice but HAVE revenue (for private/AeRO companies with metadata)
    cleaned_companies = [c for c in companies if c.get('stockPrice') is not None or c.get('latestRevenue') > 0]
    
    with open(OUTPUT_FILE, "w", encoding='utf-8') as f:
        json.dump(cleaned_companies, f, indent=4, ensure_ascii=False)
    
    print(f"Successfully saved {len(cleaned_companies)} companies to {OUTPUT_FILE}")

if __name__ == "__main__":
    fetch_data()
