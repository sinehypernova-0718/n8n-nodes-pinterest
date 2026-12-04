import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAbTestAdAccountId, parseAbTestBatchBody } from './common';

export async function createAbTestRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'POST',
		url: `/ad_accounts/${getAbTestAdAccountId.call(this, itemIndex)}/ab_tests`,
		body: parseAbTestBatchBody.call(this, itemIndex, 'create'),
	};
}
