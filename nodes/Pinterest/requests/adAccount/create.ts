import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { parseJsonBody } from './common';

export async function createAdAccountRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'POST',
		url: '/ad_accounts',
		body: parseJsonBody.call(this, itemIndex, 'body', 'Ad Account'),
	};
}
