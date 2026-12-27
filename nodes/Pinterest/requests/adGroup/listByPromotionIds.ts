import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdGroupAdAccountId } from './common';

export async function listAdGroupsByPromotionIdsRequest(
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
	const promotionIds = (this.getNodeParameter('promotion_ids', itemIndex, '') as string)
		.split(',')
		.map((id) => id.trim())
		.filter(Boolean);
	if (
		!promotionIds.length ||
		promotionIds.length > 250 ||
		promotionIds.some((id) => !/^\d{1,18}$/.test(id))
	) {
		throw new NodeOperationError(
			this.getNode(),
			'Promotion IDs must contain 1 to 250 numeric IDs of up to 18 digits',
			{ itemIndex },
		);
	}
	const qs: IDataObject = { promotion_ids: promotionIds, page_size: pageSize };
	if (bookmark) qs.bookmark = bookmark;
	const order = this.getNodeParameter('order', itemIndex, '');
	if (order) qs.order = order;
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/promotion_applied_entities`,
		qs,
		arrayFormat: 'repeat',
	};
}
