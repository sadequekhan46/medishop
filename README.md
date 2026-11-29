# Week 2 -- Static Website Hosting Using AWS S3 and CloudFront

## Project Overview

This project demonstrates how to deploy a static website on **Amazon Web
Services (AWS)** using **Amazon S3 Static Website Hosting** and **Amazon
CloudFront**.

The website, **MediShop -- Online Pharmacy**, is a responsive static
website that provides an online pharmacy browsing experience. Visitors
can explore healthcare products, search medicines, view product
information, and use a demonstration shopping cart.

Amazon S3 stores the website files, while Amazon CloudFront acts as a
Content Delivery Network (CDN) to deliver website content.

This task was completed as part of the **WeIntern Cloud Computing --
Week 2 Assignment**.

## Live Website

-   **CloudFront URL:** https://djrrjaattz7zq.cloudfront.net

![Live Website](screenshots/MediShop.png)

The S3 static website endpoint was also tested successfully.

## Objectives

-   Create an Amazon S3 bucket for static website hosting.
-   Upload HTML, CSS, JavaScript, and image files.
-   Enable static website hosting in Amazon S3.
-   Configure public read access using an S3 bucket policy.
-   Set the index and error documents.
-   Verify the website through the S3 website endpoint.
-   Configure Amazon CloudFront as a CDN.
-   Verify the website through the CloudFront distribution URL.

## Technologies Used

  Technology / Service        | Purpose
  ----------------------------|-----------------------------------------
  Amazon S3                   |Static website hosting and file storage
  Amazon CloudFront           |Content Delivery Network (CDN)
  HTML5                       |Website structure
  CSS3                        |Styling and responsive design
  JavaScript                  |Website functionality
  AWS IAM / S3 Bucket Policy  |Access permissions
  AWS Management Console      |Cloud resource configuration

## Website Features

The MediShop website includes:

-   Responsive homepage design.
-   Medicine search functionality.
-   Healthcare product categories.
-   Product listings with images and prices.
-   Add-to-cart functionality.
-   Shopping cart with quantity management.
-   Prescription-required indicators.
-   Healthcare safety information.
-   Frequently Asked Questions (FAQ).
-   Custom 404 error page.
-   Responsive layout and dark-mode support.

> **Note:** The shopping cart is a demonstration feature. The website
> does not process real orders or payments.

## AWS Configuration

  Configuration       |  Value
  ---------------------| ---------------------------------
  Cloud provider       | Amazon Web Services
  S3 bucket name       | `dev-medishop`
  AWS Region          |  `ap-southeast-2`
  S3 hosting type      | Static Website Hosting
  Index document      |  `index.html`
  Error document      |  `error.html`
  Public access        | Enabled
  Bucket permission    | `s3:GetObject`
  CDN                  | Amazon CloudFront
  CloudFront origin    | S3 REST endpoint
  Origin Access        | Origin Access Control (OAC)
  Signing protocol     | AWS Signature Version 4 (SigV4)
  Default root object  | `index.html`

## Architecture

``` text
                     Visitors
                         |
                         v
                    Web Browser
                         |
                         v
                Amazon CloudFront
                 (CDN / HTTPS)
                         |
              Cache hit? | Cache miss
                   |     |
                   |     v
                   |  Origin Access
                   |  Control (OAC)
                   |     |
                   |     v
                   |  Amazon S3
                   | (Website Files)
                   |     |
                   +-----+
                         |
                         v
                  Website Content
```

### Request Flow

1.  Users open the MediShop website through a web browser.
2.  CloudFront receives incoming website requests.
3.  CloudFront checks its cache for the requested content.
4.  If the content needs to be  retrieved from the origin, CloudFront uses
    OAC to authenticate the request.
5.  Amazon S3 provides the requested website files.
6.  CloudFront delivers the content to users.

## Implementation Steps

### 1. Create the S3 Bucket

1.  Open the AWS Management Console and navigate to **Amazon S3**.
2.  Select **Create bucket**.
3.  Enter the bucket name `dev-medishop`.
4.  Select the AWS Region `ap-southeast-2`.
5.  Configure the bucket settings and create the bucket.

![dev-medishop](screenshots/dev-medishop-bucket.png)

### 2. Configure Public Access

1.  Open the `dev-medishop` bucket.
2.  Navigate to the **Permissions** tab.
3.  Find **Block Public Access** settings.
4.  For this assignment, disable the four public-access blocking
    options, subject to account permissions.
5.  Save the changes.

![Block Public Access](screenshots/Block-public-access.png)

This allows the bucket policy to grant public read access.

> **Security note:** Public access is enabled for this assignment. Do
> not upload confidential files, credentials, or private information to
> the bucket.

### 3. Upload Website Files

Upload the website files---including HTML, CSS, JavaScript, and image
assets---to the **root of the S3 bucket**.

![Upload Website Files](screenshots/upload-files.png)

### 4. Enable Static Website Hosting

1.  Open the S3 bucket and navigate to **Properties**.
2.  Scroll to **Static Website Hosting** and select **Edit**.
3.  Enable static website hosting.
4.  Select **Host a static website**.
5.  Configure the following documents:

  Setting          Value
  ---------------- --------------
  Index document   `index.html`
  Error document   `error.html`

6.  Save the configuration.

![Enable Static Website Hosting](screenshots/static-web-hosting.png)

After hosting is enabled, AWS provides an S3 website endpoint.

### 5. Configure the S3 Bucket Policy

Navigate to:

**S3 → dev-medishop → Permissions → Bucket Policy**

A bucket policy was configured to allow public read access and authorize
the configured CloudFront distribution through OAC.

![S3 Bucket Policy](screenshots/bucket-policy.png)

The policy contains these permission elements:

  -----------------------------------------------------------------------
  Policy element                     | Purpose
  ----------------------------------- |-----------------------------------
  `PublicReadAccess`                  |Allows public users to retrieve website objects
  `AllowCloudFrontServicePrincipal`   |Allows the specified CloudFront distribution to retrieve S3 objects
|
  `s3:GetObject`                      |Grants permission to read and download objects
|
  `Principal: "*"`                    |Applies the public-read permission to all users
  -----------------------------------------------------------------------

The CloudFront service-principal permission authorizes the distribution
to access the S3 origin.

### 6. Verify S3 Website Hosting

1.  Open the bucket's **Properties** tab.
2.  Find **Static Website Hosting**.
3.  Copy the **Bucket Website Endpoint**.
4.  Open the endpoint in a browser.
5.  Confirm that the MediShop homepage loads successfully.

![Verify S3 Website Hosting](screenshots/s3-endpoint.png)

The S3 website endpoint was tested successfully.

### 7. Create a CloudFront Distribution

1.  Open the **Amazon CloudFront** console.

2.  Select **Create distribution**.

3.  Select the S3 bucket as the origin.

4.  Use the S3 REST endpoint:

    `dev-medishop.s3.ap-southeast-2.amazonaws.com`

5.  Configure Origin Access Control (OAC).

6.  Select an existing OAC or create a new one.

7.  Set the signing behavior to **Sign requests**.

8.  Use **AWS Signature Version 4 (SigV4)**.

9.  Configure the distribution settings and create the distribution.

![CloudFront Distribution](screenshots/cloudfront-distro.png)

### 8. Configure Origin Access Control (OAC)

OAC was configured to allow CloudFront to securely access the S3 REST
origin.

  Setting           | Value
  ------------------ |-----------------------
  Origin type        |S3
  Origin access     | Origin Access Control
  Signing behavior  | Sign requests
  Signing protocol  | SigV4

The CloudFront service-principal permission was included in the S3
bucket policy to authorize the distribution.

> **Important:** The S3 bucket also retains public-read access for the
> assignment's S3 static website endpoint requirement. OAC provides an
> additional authenticated CloudFront access path; it does **not** make
> this bucket private.

### 9. Configure the Default Root Object

The CloudFront default root object was set to `index.html` so users can
open the distribution domain without manually entering the filename.

Navigate to:

**CloudFront → Distribution → General → Settings → Edit**

Set **Default root object** to:

`index.html`

Save the changes.

![Default Root Object](screenshots/Default-Root-Object.png)

### 10. Deploy and Test CloudFront

1.  Save the CloudFront distribution configuration.
2.  Wait until the distribution status becomes **Deployed**.
3.  Open the CloudFront distribution domain in a browser.
4.  Verify that the MediShop website loads correctly.


![Deploy CloudFront](screenshots/MediShop.png)

The CloudFront distribution was successfully deployed and tested.

## Verification Results

  Test                                    |Result
  ---------------------------------------| ------------
  Website files uploaded to S3            |Successful
  S3 website endpoint opened in browser   |Successful
  CloudFront distribution created        | Successful
  CloudFront distribution deployed        |Successful
  Website opened through CloudFront URL   |Successful

## Security Considerations

-   Public read access was enabled to meet the assignment's S3 website
    endpoint requirement.
-   The bucket policy also authorizes the configured CloudFront
    distribution through OAC.
-   The S3 bucket is **not private** while public-read access remains
    enabled.
-   Do not store credentials, confidential information, or private files
    in this bucket.
-   For a production deployment, review the access design and consider
    using a private S3 bucket accessible only through CloudFront OAC.
    Note that S3's REST origin with OAC is distinct from the S3 static
    website endpoint.

## Outcome

The MediShop static website was successfully hosted on Amazon S3 and
delivered through Amazon CloudFront. Both the S3 website endpoint and
the CloudFront distribution URL were tested, and the website loaded
successfully.

This task provided practical experience with S3 static website hosting,
bucket permissions, bucket policies, CloudFront distributions, Origin
Access Control, and CDN-based content delivery.

## Author

**Sadeque Khan**

Cloud Computing Trainee  
WeIntern – Cloud Computing Program