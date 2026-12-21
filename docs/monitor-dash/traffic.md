---
sidebar_position: 4
title: Traffic analytics
---

# Traffic analytics

MonitorDash counts the visits to your sites with a small script. It sets no cookies and does not store visitors' IP addresses.

## Turn on tracking

1. Open **Sites**, edit the site and tick **Track visits**. Make sure the site's **URL** is exact — only visits from that domain are accepted.
2. Copy the line shown under the checkbox and put it in every page of your site, for example before `</head>`:

```html
<script src="https://monitordash.mobisync.eu/js/md-track.js" data-site="YOUR_SITE_ID" defer></script>
```

Replace `YOUR_SITE_ID` with the site's **SiteId**. The first visits appear under **Traffic** within a minute.

### Single-page apps

The script also counts page changes in single-page apps (React, Vue, Angular and others) that use the browser's history, so no extra code is needed.

### Sending visits yourself

If you cannot add a script, send a visit with a `POST` request from your site's pages:

```js
fetch('https://monitordash.mobisync.eu/api/tracking/visit', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    siteId: 'YOUR_SITE_ID',
    pageUrl: location.href,
    referrer: document.referrer,
    language: navigator.language,
  }),
  keepalive: true,
});
```

| Field | Required | Notes |
|---|---|---|
| `siteId` | yes | The site's SiteId. |
| `pageUrl` | yes | Full page address, up to 2000 characters. Its domain must match the site's URL. |
| `referrer` | no | Where the visitor came from. |
| `utmSource`, `utmMedium`, `utmCampaign` | no | Campaign tags, up to 200 characters each. |
| `screenWidth`, `screenHeight` | no | Screen size in pixels. |
| `language` | no | Browser language, for example `en-US`. |

The answer is `204` when the visit is saved, `400` when the request is not valid and `403` when the site does not accept visits from that page (tracking is off, or the domain does not match).

## What you see

**Traffic** shows all your tracked sites for the last 24 hours or 2, 3, 7, 14 or 30 days, with visits, distinct cities and visits from Facebook compared to others. Click a site for its full report:

- total visits, unique visitors, distinct cities and the change against the previous period;
- countries, cities, referring domains and a map of the visits;
- visits by day or hour, top pages, hour of day (UTC);
- devices, browsers and languages;
- UTM source, campaign and medium.

## Share a site's traffic

To let another MonitorDash user see a site's traffic, edit the site and enter their username under traffic sharing. They see the report read-only, marked as shared.

## Privacy

- The script sets no cookies and uses no local storage.
- IP addresses are not stored. Unique visitors are counted with a one-way code built from the IP address, browser and day, so the same person is not recognised on the next day.
- Country and city are worked out on our server from the IP address, then the address is discarded.
- Visit records are kept for 30 days.
