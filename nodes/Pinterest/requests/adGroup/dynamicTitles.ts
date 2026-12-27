import type { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdGroupAdAccountId, getAdGroupId } from './common';

function getDynamicTitlesBase(this: IExecuteFunctions, itemIndex: number): string {
	return `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/ad_groups/${getAdGroupId.call(this, itemIndex)}/dynamic_titles`;
}

export async function getDynamicTitlesUploadUrlRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return { method: 'GET', url: `${getDynamicTitlesBase.call(this, itemIndex)}/uploads` };
}

export async function getDynamicTitlesDownloadUrlRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return { method: 'GET', url: `${getDynamicTitlesBase.call(this, itemIndex)}/csv` };
}

export async function getDynamicTitlesStatusRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return { method: 'GET', url: `${getDynamicTitlesBase.call(this, itemIndex)}/status` };
}

export async function processDynamicTitlesCsvRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const requestId = (this.getNodeParameter('request_id', itemIndex, '') as string).trim();
	if (!requestId) {
		throw new NodeOperationError(this.getNode(), 'Request ID is required', { itemIndex });
	}
	return {
		method: 'POST',
		url: getDynamicTitlesBase.call(this, itemIndex),
		body: { request_id: requestId },
	};
}
