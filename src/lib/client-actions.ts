
'use server';

import { checkAnafIdentity } from './anaf-identity';

export async function checkIdentityAction(cui: string) {
    return await checkAnafIdentity(cui);
}
