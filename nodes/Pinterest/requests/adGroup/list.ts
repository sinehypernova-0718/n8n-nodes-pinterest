import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdGroupAdAccountId } from './common';

export async function listAdGroupsRequest(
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
	if (
		typeof additional.campaign_ids === 'string' &&
		additional.campaign_ids.trim() &&
		typeof additional.ad_group_ids === 'string' &&
		additional.ad_group_ids.trim()
	) {
		throw new NodeOperationError(this.getNode(), 'Specify campaign_ids or ad_group_ids, not both', {
			itemIndex,
		});
	}
	for (const key of ['campaign_ids', 'ad_group_ids']) {
		const value = additional[key];
		if (typeof value === 'string' && value.trim()) {
			const ids = value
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
	}
	if (additional.order) qs.order = additional.order;
	if (Array.isArray(additional.entity_statuses) && additional.entity_statuses.length) {
		qs.entity_statuses = additional.entity_statuses;
	}
	if (additional.translate_interests_to_names !== undefined) {
		qs.translate_interests_to_names = additional.translate_interests_to_names;
	}
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/ad_groups`,
		qs,
		arrayFormat: 'repeat',
	};
}
