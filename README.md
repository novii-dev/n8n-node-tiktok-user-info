# n8n node: Tiktok User Profile API

Get real-time TikTok user profile information by username, URL, or user ID. Extract followers, following, total likes, video count, bio, links, and verification status with no pre-built databases.

This community node runs the [Tiktok User Profile API](https://apify.com/novi/tiktok-user-info-api?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-tiktok-user-info-api` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-tiktok-user-info-api` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/novi/tiktok-user-info-api?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Username(s)**<br>`usernames` | List |  | Username(s) of TikTok users to scrape. Ex: nike |
| **User's ID(s)**<br>`userIds` | List |  | User ID, get from other TikTok API data. Ex: 6714563164218679553 |
| **User's URL(s)**<br>`urls` | List |  | User URL from TikTok. Ex: https://www.tiktok.com/@nickiminaj |
| **Username**<br>`username` | Text |  | Legacy single username input. Prefer 'usernames' above. Ex: nike |
| **User's ID**<br>`userId` | Text |  | User ID, get from other TikTok API data. Ex: 6714563164218679553 |
| **User's URL**<br>`url` | Text |  | User URL from TikTok. Ex: https://www.tiktok.com/@nickiminaj |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "account_type": 3,
  "ad_virtual": false,
  "avatar_168x168": {
    "uri": "tos-useast8-avt-0068-tx2/0fea8878ce6c3e962d07e6d1fcef44c6",
    "url_list": [
      "https://p16-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter...",
      "https://p19-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter..."
    ],
    "url_prefix": null
  },
  "avatar_300x300": {
    "uri": "tos-useast8-avt-0068-tx2/0fea8878ce6c3e962d07e6d1fcef44c6",
    "url_list": [
      "https://p16-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter...",
      "https://p19-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter..."
    ],
    "url_prefix": null
  },
  "avatar_larger": {
    "uri": "tos-useast8-avt-0068-tx2/0fea8878ce6c3e962d07e6d1fcef44c6",
    "url_list": [
      "https://p16-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter...",
      "https://p19-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter..."
    ],
    "url_prefix": null
  },
  "avatar_medium": {
    "uri": "tos-useast8-avt-0068-tx2/0fea8878ce6c3e962d07e6d1fcef44c6",
    "url_list": [
      "https://p16-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter...",
      "https://p19-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter..."
    ],
    "url_prefix": null
  },
  "avatar_thumb": {
    "uri": "tos-useast8-avt-0068-tx2/0fea8878ce6c3e962d07e6d1fcef44c6",
    "url_list": [
      "https://p16-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter...",
      "https://p19-common-sign.tiktokcdn-eu.com/tos-maliva-avt-0068/0fea8878ce6c3e962d07e6d1fcef44c6~tplv-tiktokx-cropcenter..."
    ],
    "url_prefix": null
  },
  "aweme_count": 3525,
  "bio_secure_url": "https://www.tiktoklinksafety.eu/link/v2?aid=1233&lang=en&scene=bio_url&target=https%3A%2F%2Flinktr.ee%2Fwpuniverse",
  "bio_url": "https://linktr.ee/wpuniverse",
  "biz_account_info": {
    "added_contact_and_link_list": null,
    "android_download_app_link": "",
    "coupon_list": null,
    "ios_download_app_link": "",
    "leads_gen": {},
    "permission_list": [
      "004019",
      "017002"
    ],
    "rba_user_info": {}
  },
  "can_message_follow_status_list": [
    0,
    1
  ],
  "category": "Media & Entertainment",
  "commerce_user_info": {
    "ad_revenue_rits": null
  },
  "commerce_user_level": 0,
  "custom_verify": "",
  "enterprise_verify_reason": "Verified account",
  "favoriting_count": 0,
  "follow_status": 0,
  "follower_count": 2094985,
  "follower_status": 0,
  "following_count": 64,
  "forward_count": 0,
  "has_open_favorite": false,
  "ins_id": ""
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): all current Actor input fields; one n8n item per result (before, a single item with the results under keys "0", "1", ...); the Actor's example (prefill) values are no longer added to your input; failed runs now raise a clear error.

## Links

- [Actor on Apify Store](https://apify.com/novi/tiktok-user-info-api?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/novi/tiktok-user-info-api/issues)

## License

[MIT](LICENSE.md)
