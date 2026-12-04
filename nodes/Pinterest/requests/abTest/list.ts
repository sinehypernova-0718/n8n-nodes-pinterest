import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAbTestAdAccountId } from './common';

export async function listAbTestsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
	bookmark?: string,
): Promise<IHttpRequestOptions> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const pageSize = returnAll ? 250 : (this.getNodeParameter('limit', itemIndex, 50) as number);
	if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 250) {
		throw new NodeOperationError(this.getNode(), 'Limit must be an integer between 1 and 250', {
			itemIndex,
		});
	}
	const qs: IDataObject = { page_size: pageSize };
	if (bookmark) qs.bookmark = bookmark;
	return {
		method: 'GET',
		url: `/ad_accounts/${getAbTestAdAccountId.call(this, itemIndex)}/ab_tests`,
		qs,
	};
}
