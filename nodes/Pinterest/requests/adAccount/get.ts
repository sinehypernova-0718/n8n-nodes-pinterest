import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAdAccountId } from './common';

export async function getAdAccountRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return { method: 'GET', url: `/ad_accounts/${getAdAccountId.call(this, itemIndex)}` };
}
