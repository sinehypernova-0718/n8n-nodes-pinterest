import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { requiredDate, validateAnalyticsDateRange } from '../campaign/common';
import { getAdsAdAccountId, splitAdsIds } from './common';

function analyticsQuery(this: IExecuteFunctions, itemIndex: number): IDataObject {
	const startDate = requiredDate.call(this, itemIndex, 'start_date');
	const endDate = requiredDate.call(this, itemIndex, 'end_date');
	const columns = (this.getNodeParameter('columns', itemIndex, '') as string)
		.split(',')
		.map((column) => column.trim())
		.filter(Boolean);
	if (!columns.length) {
		throw new NodeOperationError(this.getNode(), 'Columns are required', { itemIndex });
	}
	const granularity = this.getNodeParameter('granularity', itemIndex, 'TOTAL') as string;
	validateAnalyticsDateRange.call(this, itemIndex, startDate, endDate, granularity);
	const qs: IDataObject = {
		start_date: startDate,
		end_date: endDate,
		columns: columns.join(','),
		granularity,
	};
	const additional = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	for (const key of [
		'click_window_days',
		'engagement_window_days',
		'view_window_days',
		'conversion_report_time',
		'reporting_timezone',
	]) {
		if (additional[key] !== undefined && additional[key] !== '') qs[key] = additional[key];
	}
	return qs;
}

export async function getAdAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const adIds = splitAdsIds.call(this, itemIndex, 'ad_ids', 250);
	const campaignIds = splitAdsIds.call(this, itemIndex, 'campaign_ids', 250);
	const pinIds = splitAdsIds.call(this, itemIndex, 'pin_ids', 100);
	if (adIds) {
		if (campaignIds || pinIds) {
			throw new NodeOperationError(this.getNode(), 'Use ad_ids or both campaign_ids and pin_ids', {
				itemIndex,
			});
		}
	} else if (!campaignIds || !pinIds) {
		throw new NodeOperationError(
			this.getNode(),
			'Provide ad_ids or both campaign_ids and pin_ids',
			{
				itemIndex,
			},
		);
	}
	const qs = analyticsQuery.call(this, itemIndex);
	if (adIds) qs.ad_ids = adIds;
	if (campaignIds) qs.campaign_ids = campaignIds;
	if (pinIds) qs.pin_ids = pinIds;
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/ads/analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}

export async function getAdTargetingAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const qs = analyticsQuery.call(this, itemIndex);
	qs.ad_ids = splitAdsIds.call(this, itemIndex, 'ad_ids', 250, true);
	const targetingTypes = this.getNodeParameter('targeting_types', itemIndex, []) as string[];
	if (!targetingTypes.length || targetingTypes.length > 14) {
		throw new NodeOperationError(this.getNode(), 'Targeting Types must contain 1 to 14 values', {
			itemIndex,
		});
	}
	qs.targeting_types = targetingTypes.join(',');
	const additional = this.getNodeParameter('targetingOptions', itemIndex, {}) as IDataObject;
	for (const key of ['attribution_types', 'sort_columns']) {
		const value = additional[key];
		if (Array.isArray(value) && value.length) {
			const maximum = key === 'attribution_types' ? 2 : 2;
			if (value.length > maximum) {
				throw new NodeOperationError(
					this.getNode(),
					`${key} must contain at most ${maximum} values`,
					{ itemIndex },
				);
			}
			qs[key] = key === 'attribution_types' ? value.join(',') : value;
		} else if (typeof value === 'string' && value.trim()) {
			const values = value
				.split(',')
				.map((entry) => entry.trim())
				.filter(Boolean);
			if (values.length > 2) {
				throw new NodeOperationError(this.getNode(), `${key} must contain at most 2 values`, {
					itemIndex,
				});
			}
			qs[key] = key === 'attribution_types' ? values.join(',') : values;
		}
	}
	if (additional.sort_ascending !== undefined) qs.sort_ascending = additional.sort_ascending;
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/ads/targeting_analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}
