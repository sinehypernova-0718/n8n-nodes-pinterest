import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdsAdAccountId } from './common';

export async function listAdsRequest(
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
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	const filterKeys = ['campaign_ids', 'ad_group_ids', 'ad_ids'];
	const filters = filterKeys.filter(
		(key) => typeof additional[key] === 'string' && (additional[key] as string).trim(),
	);
	if (filters.length > 1) {
		throw new NodeOperationError(
			this.getNode(),
			'Specify only one of campaign_ids, ad_group_ids, or ad_ids',
			{
				itemIndex,
			},
		);
	}
	for (const key of filters) {
		const raw = additional[key] as string;
		const ids = raw
			.split(',')
			.map((id) => id.trim())
			.filter(Boolean);
		if (!ids.length || ids.length > 250 || ids.some((id) => !/^\d{1,18}$/.test(id))) {
			throw new NodeOperationError(this.getNode(), `${key} must contain up to 250 numeric IDs`, {
				itemIndex,
			});
		}
		qs[key] = ids;
	}
	if (Array.isArray(additional.entity_statuses) && additional.entity_statuses.length) {
		qs.entity_statuses = additional.entity_statuses;
	}
	if (additional.order) qs.order = additional.order;
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/ads`,
		qs,
		arrayFormat: 'repeat',
	};
}

export async function getAdRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const id = (this.getNodeParameter('adId', itemIndex, '') as string).trim();
	if (!/^\d{1,18}$/.test(id)) {
		throw new NodeOperationError(this.getNode(), 'Ad ID must contain 1 to 18 digits', {
			itemIndex,
		});
	}
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/ads/${id}`,
	};
}
