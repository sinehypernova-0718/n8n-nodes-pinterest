import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { requiredDate, validateAnalyticsDateRange } from '../campaign/common';
import { getAdGroupAdAccountId } from './common';

function splitIds(this: IExecuteFunctions, itemIndex: number): string[] {
	const ids = (this.getNodeParameter('ad_group_ids', itemIndex, '') as string)
		.split(',')
		.map((id) => id.trim())
		.filter(Boolean);
	if (!ids.length || ids.length > 250 || ids.some((id) => !/^\d{1,18}$/.test(id))) {
		throw new NodeOperationError(this.getNode(), 'ad_group_ids must contain 1 to 250 numeric IDs', {
			itemIndex,
		});
	}
	return ids;
}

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
		ad_group_ids: splitIds.call(this, itemIndex),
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

export async function getAdGroupAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/ad_groups/analytics`,
		qs: {
			...analyticsQuery.call(this, itemIndex),
			...((this.getNodeParameter('aggregate_report_rows', itemIndex, false) === true ||
				(this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject)
					.aggregate_report_rows === true) && {
				aggregate_report_rows: true,
			}),
		},
		arrayFormat: 'repeat',
	};
}

export async function getAdGroupTargetingAnalyticsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const qs = analyticsQuery.call(this, itemIndex);
	const targetingTypes = this.getNodeParameter('targeting_types', itemIndex, []) as string[];
	if (!targetingTypes.length) {
		throw new NodeOperationError(this.getNode(), 'Targeting Types are required', { itemIndex });
	}
	if (targetingTypes.length > 14) {
		throw new NodeOperationError(this.getNode(), 'Targeting Types must contain at most 14 values', {
			itemIndex,
		});
	}
	qs.targeting_types = targetingTypes.join(',');
	const additionalFields = this.getNodeParameter('additionalFields', itemIndex, {}) as IDataObject;
	const targetingOptions = this.getNodeParameter('targetingOptions', itemIndex, {}) as IDataObject;
	const additional = { ...additionalFields, ...targetingOptions };
	const attributionTypes = additional.attribution_types;
	if (Array.isArray(attributionTypes) && attributionTypes.length) {
		if (attributionTypes.length > 2) {
			throw new NodeOperationError(
				this.getNode(),
				'attribution_types must contain at most 2 values',
				{
					itemIndex,
				},
			);
		}
		qs.attribution_types = attributionTypes.join(',');
	}
	for (const key of ['sort_columns']) {
		const value = additional[key];
		if (typeof value === 'string' && value.trim()) {
			qs[key] = value
				.split(',')
				.map((entry) => entry.trim())
				.filter(Boolean);
			if ((qs[key] as string[]).length > 2) {
				throw new NodeOperationError(this.getNode(), `${key} must contain at most 2 values`, {
					itemIndex,
				});
			}
		}
	}
	if (additional.sort_ascending !== undefined) qs.sort_ascending = additional.sort_ascending;
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdGroupAdAccountId.call(this, itemIndex)}/ad_groups/targeting_analytics`,
		qs,
		arrayFormat: 'repeat',
	};
}

