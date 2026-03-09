import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

// Helper functions for parameter extraction
function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value);
	}
	return { [paramName]: result };
}

// @ts-ignore
function getJsonParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	try {
		const rawValue = context.getNodeParameter(paramName, itemIndex);
		if (typeof rawValue === 'string' && rawValue.trim() === '') {
			return {};
		}
		return { [paramName]: typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue };
	} catch (error) {
		throw new Error(`Invalid JSON in parameter "${paramName}": ${(error as Error).message}`);
	}
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
		...defaultInput,
		// Username (s) (usernames)
		...getFixedCollectionParam(context, 'usernames', itemIndex, 'values', 'mapValues'),
		// User's ID (s) (userIds)
		...getFixedCollectionParam(context, 'userIds', itemIndex, 'values', 'mapValues'),
		// User's URL(s) (urls)
		...getFixedCollectionParam(context, 'urls', itemIndex, 'values', 'mapValues'),
		// Username (username)
		...getOptionalParam(context, 'username', itemIndex),
		// User's ID (userId)
		...getOptionalParam(context, 'userId', itemIndex),
		// User's URL (url)
		...getOptionalParam(context, 'url', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Username (s)",
    "name": "usernames",
    "description": "Username of User to scrap. Username has highest priority. Ex: nike",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "User's ID (s)",
    "name": "userIds",
    "description": "User ID, get from other TikTok API data. Ex: 6714563164218679553",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "User's URL(s)",
    "name": "urls",
    "description": "User URL from TikTok. Ex: https://www.tiktok.com/@nickiminai",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "Username",
    "name": "username",
    "description": "Username of User to scrap. Username has highest priority. Ex: nike",
    "required": false,
    "default": "nike",
    "type": "string"
  },
  {
    "displayName": "User's ID",
    "name": "userId",
    "description": "User ID, get from other TikTok API data. Ex: 6714563164218679553",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "User's URL",
    "name": "url",
    "description": "User URL from TikTok. Ex: https://www.tiktok.com/@nickiminai",
    "required": false,
    "default": "",
    "type": "string"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
