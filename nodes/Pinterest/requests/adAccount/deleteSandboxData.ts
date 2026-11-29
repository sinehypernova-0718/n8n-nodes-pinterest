import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAdAccountId } from './common';

export async function deleteSandboxAdAccountDataRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'DELETE',
		url: `/ad_accounts/${getAdAccountId.call(this, itemIndex)}/sandbox`,
	};
}
