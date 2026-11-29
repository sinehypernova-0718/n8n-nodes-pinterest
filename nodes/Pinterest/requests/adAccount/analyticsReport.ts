import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdAccountId, parseJsonBody } from './common';

export async function getAnalyticsReportRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const token = (this.getNodeParameter('token', itemIndex, '') as string).trim();
	if (!token)
		throw new NodeOperationError(this.getNode(), 'Report token is required', { itemIndex });
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdAccountId.call(this, itemIndex)}/reports`,
		qs: { token },
	};
}

export async function createAnalyticsReportRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdAccountId.call(this, itemIndex)}/reports`,
		body: parseJsonBody.call(this, itemIndex, 'body', 'Analytics report request'),
	};
}
