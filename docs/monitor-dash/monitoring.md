---
sidebar_position: 3
title: Monitoring
---

# Monitoring

MonitorDash checks each of your sites regularly (every 15 minutes) and records whether it answered, how fast and with which status code.

## Site settings

Open **Sites**, then add or edit a site:

| Setting | Meaning |
|---|---|
| **Display name** | The name shown everywhere in MonitorDash. |
| **URL** | The address that is checked. |
| **Expected status** | The HTTP status that means "up". Default `200`. |
| **Timeout (s)** | How long to wait for an answer, 1–120 seconds. Default `30`. |
| **Uptime** | Check whether the site is up. |
| **SSL** | Check the SSL certificate and its expiry date. |
| **Enabled** | Turn all checks for the site on or off. |
| **Test site** | Keeps staging and test servers in a separate list. |

The **SiteId** is created automatically and cannot be changed. You need it for [traffic tracking](traffic.md).

## The Monitoring page

**Monitoring** lists all your sites for the last 24 hours, 7 days or 30 days:

- current status (UP or down) and response time;
- days until the SSL certificate expires;
- uptime in percent for the period;
- a strip with the outages (times in UTC).

Click **Details** for one site to see:

- **Current Status**, average **Response Time**, **Uptime** and **SSL Days Remaining**;
- a 30-day uptime chart;
- **SSL Certificate Details**: issuer, subject, valid from and to, days until expiry;
- **Recent Uptime Checks** with time, status, response time, status code and error.

## Alerts

- In the web app, status changes and SSL warnings appear under the bell in the top bar while you are signed in.
- In the [mobile app](mobile-app.md) you get a push notification when a site goes down (**Site DOWN**) and when it is back (**Site UP**).
- An SSL certificate is flagged when it expires in less than 30 days.
