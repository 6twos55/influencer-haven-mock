const PrivacyPolicyPage = () => {
  const sections = [
    {
      title: "1. Use of the Website and Services",
      items: [
        "You must be at least 18 years old or have parental or guardian consent to use the Website and Services.",
        "You may not use the Website or Services for any illegal or unauthorized purpose.",
        "You agree to use the Website and Services in accordance with all applicable laws and regulations.",
      ],
    },
    {
      title: "2. User Accounts",
      items: [
        "You may create an account on the Website to place orders, manage your account information, and access certain features.",
        "You are responsible for maintaining the confidentiality of your account information, including your password.",
        "You are responsible for all activity that occurs under your account.",
      ],
    },
    {
      title: "3. Orders and Payment",
      items: [
        "When you place an order on the Website, you are offering to purchase the selected items or services at the listed prices.",
        "We reserve the right to reject any order for any reason.",
        "We accept payment via all major credit cards, debit cards, and supported digital payment methods.",
        "You agree to pay the full amount for your order, including any applicable taxes and fees.",
      ],
    },
    {
      title: "4. Intellectual Property",
      items: [
        "The content of the Website and Services, including trademarks, copyrights, and other intellectual property rights, is the property of Influencer Haven or its licensors.",
        "You may not use any content on the Website or Services without prior written permission.",
      ],
    },
    {
      title: "5. Disclaimer of Warranties",
      items: [
        'THE WEBSITE AND SERVICES ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED.',
        "WE DISCLAIM ALL WARRANTIES, INCLUDING, BUT NOT LIMITED TO, WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.",
      ],
    },
    {
      title: "6. Limitation of Liability",
      items: [
        "WE WILL NOT BE LIABLE FOR ANY DAMAGES ARISING OUT OF YOUR USE OF THE WEBSITE OR SERVICES, INCLUDING, BUT NOT LIMITED TO, DIRECT, INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR SPECIAL DAMAGES.",
      ],
    },
    {
      title: "7. Governing Law and Dispute Resolution",
      items: [
        "These Terms will be governed by and construed in accordance with the laws of [Your Jurisdiction].",
        "Any dispute arising out of or relating to these Terms will be resolved by the courts of [Your Jurisdiction].",
      ],
    },
    {
      title: "8. Entire Agreement",
      items: [
        "These Terms constitute the entire agreement between you and Influencer Haven regarding your use of the Website and Services.",
      ],
    },
    {
      title: "9. Changes to the Terms",
      items: [
        "We may update these Terms from time to time. Any changes will be posted on the Website. We encourage you to review these Terms periodically for updates.",
      ],
    },
    {
      title: "10. Refund Policy",
      items: [
        "All transactions are considered final. Refunds will only be processed if both parties mutually agree to cancel the order or if the Influencer Haven dispute resolution team determines a refund is warranted.",
        "If an order is placed with an influencer but the buyer fails to complete the process or requests a cancellation for reasons beyond Influencer Haven's control (e.g., poor planning or mismanagement), a fee may be charged upon issuing a refund.",
        "Refunds are issued as platform credits, added to the user's 'Influencer Haven Balance.' These credits can later be redeemed for a full refund or transferred back to the user's original payment method, as specified in their 'Account' settings.",
      ],
    },
    {
      title: "11. Contact Us",
      items: [
        "If you have any questions about these Terms, please contact us at:",
        "Influencer Haven Customer Service\n[Email Address]",
      ],
    },
  ];

  return (
    <main className="flex flex-col px-4 sm:px-10 md:px-16 xl:px-28 pt-10 sm:pt-12 md:pt-[75px] pb-24 sm:pb-28 gap-10 sm:gap-12 md:gap-[65px]">
      <section className="flex flex-col gap-6 sm:gap-8 md:gap-10">
        <p className="text-[13px] sm:text-[14px] md:text-[15px]">
          Effective Date: July 22, 2024
        </p>

        <div className="flex flex-col gap-6 sm:gap-8 md:gap-12">
          <h2 className="text-xl sm:text-2xl md:text-[41px] font-bold">
            Privacy Policy
          </h2>
          <p className="text-sm sm:text-base">
           {` Welcome to Influencer Haven (IH). We are committed to protecting
            your privacy. This Privacy Policy outlines how we collect, use,
            share, and protect your personal information when you visit our
            website ("Website") or use our services ("Services").`}
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-14">
        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">Information We Collect</h4>
          <div className="flex flex-col gap-0 sm:gap-4">
            <p className="text-sm sm:text-base">
              We collect the following types of information to provide and
              improve our services:
            </p>
            <span>
              <p className="font-semibold">Personal Information:</p>
              <ul className="list-disc list-outside ml-5 mt-1">
                <li>
                  What We Collect: Name, email address, phone number, payment
                  details, profile data, and any additional information you
                  choose to share on your account.
                </li>
                <li>
                  When We Collect: During account creation, transactions,
                  inquiries, or when updating your profile.
                </li>
              </ul>
            </span>

            <span>
              <p className="font-semibold">Non-Personal Information:</p>
              <ul className="list-disc list-outside ml-5 mt-1">
                <li>
                  Includes device type, IP address, browsing behavior, location
                  data, and demographic details.
                </li>
                <li>
                  Collected automatically through cookies, analytics tools, and
                  tracking technologies.
                </li>
              </ul>
            </span>

            <span>
              <p className="font-semibold">User-Generated Content:</p>
              <ul className="list-disc list-outside ml-5 mt-1">
                <li>
                  Includes public profiles, portfolio uploads, reviews, or
                  messages sent via the platform.
                </li>
              </ul>
            </span>
          </div>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">How We Use Your Information</h4>
          <div className="flex flex-col gap-0 sm:gap-4">
            <p className="text-sm sm:text-base">
              We use the information collected to:
            </p>
            <ul className="list-disc list-outside ml-5 mt-1">
              <li>
                Facilitate and process transactions between influencers and
                clients.
              </li>
              <li>Enhance platform functionality and user experience.</li>
              <li>Provide customer support and resolve disputes.</li>
              <li>
                Send updates, promotions, or relevant marketing materials (with
                your consent).
              </li>
              <li>{`Analyze trends to improve the platform's services.`}</li>
              <li>Ensure compliance with legal and regulatory obligations.</li>
            </ul>
          </div>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">How We Share Your Information</h4>
          <div className="flex flex-col gap-0 sm:gap-4">
            <p className="text-sm sm:text-base">
              We may share your data in the following instances:
            </p>
            <ul className="list-disc list-outside ml-5 mt-1">
              <li>
                With Third-Party Providers: To assist with payment processing,
                hosting, and analytics.
              </li>
              <li>
                With Other Users: Public profile information is visible to other
                users to facilitate transactions.
              </li>
              <li>
                For Legal Reasons: If required by law or in response to valid
                requests by public authorities.
              </li>
            </ul>
            <p className="text-sm sm:text-base">
              We do not sell your personal information to advertisers or other
              third parties.
            </p>
          </div>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">
            Cookies and Tracking Technologies
          </h4>
          <div className="flex flex-col gap-0 sm:gap-4">
            <p className="text-sm sm:text-base">
              Influencer Haven uses cookies to:
            </p>
            <ul className="list-disc list-outside ml-5 mt-1">
              <li>Provide essential platform functionalities.</li>
              <li>Save user preferences and enhance navigation.</li>
              <li>Collect non-personal data for analytics and improvements.</li>
            </ul>
            <p className="text-sm sm:text-base">
              You can control or disable cookies via your browser settings;
              however, this may affect certain features of the platform.
            </p>
          </div>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">{`Protecting Children's Privacy`}</h4>
          <p className="text-sm sm:text-base">
            Influencer Haven is designed for users aged 18 and above. We do not
            knowingly collect data from children under 13. If we become aware of
            such data being collected, it will be deleted promptly.
          </p>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">Your Privacy Rights</h4>
          <div className="flex flex-col gap-0 sm:gap-4">
            <p className="text-sm sm:text-base">
              As a user of Influencer Haven, you have the right to:
            </p>
            <ul className="list-disc list-outside ml-5 mt-1">
              <li>
                Access Your Data: Review the personal information we hold about
                you.
              </li>
              <li>Update or Correct: Modify your account details.</li>
              <li>
                Delete Your Account: Request account deletion and removal of
                associated data.
              </li>
              <li>
                Opt-Out: Unsubscribe from marketing communications at any time.
              </li>
            </ul>
            <p className="text-sm sm:text-base">
              For assistance, contact us at [Insert Email Address].
            </p>
          </div>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">Data Security</h4>
          <p className="text-sm sm:text-base">
            We employ robust measures to safeguard your data against
            unauthorized access or misuse. These include encryption, firewalls,
            and secure server hosting. Despite our efforts, no online system is
            completely secure.
          </p>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">Changes to This Privacy Policy</h4>
          <p className="text-sm sm:text-base">
           {` This Privacy Policy may be updated periodically to reflect changes
            in our practices or legal requirements. Updates will be posted on
            this page with a revised "Last Updated" date.`}
          </p>
        </span>

        <span className="flex flex-col gap-5">
          <h4 className="text-xl font-bold">Contact Us</h4>
          <p className="text-sm sm:text-base">
            If you have any questions, concerns, or requests related to your
            privacy, feel free to contact us:
          </p>
          <p className="text-sm sm:text-base font-semibold">
            Influencer Haven Support Team
          </p>
          <p className="text-sm sm:text-base">[Insert Email Address]</p>
        </span>
      </section>
    </main>
  );
};

export default PrivacyPolicyPage;
