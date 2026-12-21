---
sidebar_position: 6
title: Backups audit
---

# Backups audit

*Included in the Master plan.*

Backups audit checks every hour that your backup jobs really put fresh files of the right size into your Amazon S3 buckets. You find out that a backup stopped before you need it.

## 1. Give MonitorDash read access

Create an IAM user in AWS with access to the backup bucket only, and an access key for it. A policy like this is enough:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": "arn:aws:s3:::YOUR-BUCKET"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::YOUR-BUCKET/*"
    }
  ]
}
```

Add `s3:DeleteObject` only if you want to delete old backups from MonitorDash.

## 2. Add the bucket

Open **S3 buckets**. In **Table 1 — S3 buckets (connection)** click **Add bucket** and fill in:

- **Label** (optional), **S3 bucket** and **AWS region**;
- **Access key ID** and **Secret access key** of the IAM user.

Click **Save buckets**.

## 3. Add audit rules

In **Table 2 — Audit rules (folder & files)** click **Add rule for this bucket** for each backup job:

| Field | Meaning |
|---|---|
| **Name** | A name for the job, for example `Database nightly`. |
| **Key prefix (folder)** | The folder in the bucket where the job writes. |
| **Pattern** | The end of the file names, for example `*.bak` or `.sql.gz`. |
| **Interval** | How often a new file is expected, in hours. |
| **Minimum size (bytes)** | Smaller files count as failed. |
| **Enabled** | Turn the rule on or off. |

Click **Save audit rules**, then **Test now** to check at once.

## Statuses

| Status | Meaning |
|---|---|
| **OK** | The newest file is recent enough and big enough. |
| **Late** | The newest file is older than the interval. |
| **TooSmall** | The newest file is smaller than the minimum size. |
| **Missing** | No file matches the folder and pattern. |
| **Error** | The bucket could not be read. Check the keys and permissions. |

**Backups audit** shows each job with its latest file, size and time. Open a job to see the last 30 days, with the days a backup was found, and all files in the folder.

The [mobile app](mobile-app.md) sends a **Backup Alert** when a backup is late, too small or fails.

## Delete old backups

**Delete S3 backups older than 20 days** removes the matching files older than 20 days from your bucket. This cannot be undone.
