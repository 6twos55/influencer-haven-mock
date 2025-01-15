const TermsAndConditionsPage = () => {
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
        <p className="text-[13px] sm:text-[14px] md:text-[15px]">Effective Date: July 22, 2024</p>

        <div className="flex flex-col gap-6 sm:gap-8 md:gap-12">
          <h2 className="text-xl sm:text-2xl md:text-[41px] font-bold">
            Terms & Conditions
          </h2>
          <p className="text-sm sm:text-base">
           {` Welcome to Influencer Haven (IH). These Terms & Conditions ("Terms")
            govern your access to and use of our website (the "Website") and our
            services (the "Services"). By accessing or using the Website or
            Services, you agree to be bound by these Terms.`}
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-8 sm:gap-10 md:gap-14">
        {sections.map((section, index) => (
          <span key={index} className="flex flex-col gap-6 sm:gap-8">
            <h4 className="text-lg sm:text-xl font-bold">{section.title}</h4>
            <div className="flex flex-col gap-3 sm:gap-4">
              {section.items.map((item, idx) => (
                <p key={idx} className="text-sm sm:text-base">
                  <span className="font-semibold">{`${index + 1}.${idx + 1}`}</span> {item}
                </p>
              ))}
            </div>
          </span>
        ))}
      </section>
    </main>
  );
};

export default TermsAndConditionsPage;
