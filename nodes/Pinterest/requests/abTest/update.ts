import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { getAbTestAdAccountId, parseAbTestBatchBody } from './common';

export async function updateAbTestRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'PATCH',
		url: `/ad_accounts/${getAbTestAdAccountId.call(this, itemIndex)}/ab_tests`,
		body: parseAbTestBatchBody.call(this, itemIndex, 'update'),
	};
}
