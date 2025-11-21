import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="container mx-auto px-4 py-8 pt-28">
      <h1 className="text-3xl font-bold mb-4">Terms & Conditions</h1>
      <p className="text-sm text-gray-500 mb-6">Last Updated: 18/07/2024</p>

      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">INTRODUCTION</h2>
          <p>
            Welcome to CaveDevelopers (“Company”, “we”, “our”, or “us”). These Terms & Conditions
            (“Terms”) govern all services, products, and solutions provided by CaveDevelopers, including but
            not limited to website development, software solutions, and related digital services (collectively,
            the “Services”). By engaging with our Services, you (“Client”, “you”, or “your”) agree to these
            Terms.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">SERVICES</h2>
          <p>
            CaveDevelopers provides web development, software development, and related digital services as
            described in the signed proposal, quotation, or agreement (“Project Agreement”). Any additional
            services requested by the Client outside the scope of the Project Agreement will require a new
            written agreement and may incur extra charges.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">PAYMENT & FEES</h2>
          <p>
            All payments must be made as per the agreed schedule in the Project Agreement.
          </p>
          <h3 className="text-xl font-semibold my-2">Payment Milestones</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li><strong>20% – Project Initiation:</strong> Payable upfront before work begins (non-refundable).</li>
            <li><strong>30% – Frontend Completion:</strong> Payable upon approval of frontend design and development.</li>
            <li><strong>20% – Deployment Stage:</strong> Payable after backend integration and deployment to staging/production server.</li>
            <li><strong>30% – Final Delivery:</strong> Payable before handing over the final source code, credentials, and complete project files.</li>
          </ol>
          <p className="mt-2">
            Work will not proceed to the next stage until the payment for the current milestone is cleared.
            All fees are exclusive of applicable taxes unless otherwise stated. Delayed payments may result
            in suspension of services and additional charges.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">INTELLECTUAL PROPERTY</h2>
          <p>
            All intellectual property rights for custom code, designs, and content created by CaveDevelopers
            will remain the property of CaveDevelopers until full payment is received. After full payment,
            the final deliverables will be transferred to the Client, excluding third-party libraries, plugins, or
            proprietary tools used by CaveDevelopers. CaveDevelopers retains the right to display completed
            work in its portfolio or marketing materials.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">CLIENT RESPONSIBILITIES</h2>
          <p>
            The Client agrees to provide all necessary content, images, approvals, and feedback in a timely
            manner. Delays in providing required materials may result in project delays or additional fees.
            The Client is responsible for ensuring that all materials provided do not violate any copyright,
            trademark, or applicable law.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">REVISIONS & SCOPE</h2>
          <p>
            The Project Agreement will specify the number of free revisions included. Any requests for
            changes beyond the agreed scope will be billed at our standard hourly or project rate.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">THIRD-PARTY SERVICES</h2>
          <p>
            CaveDevelopers may use third-party tools, APIs, hosting services, or plugins to complete the
            project. We are not responsible for downtime, errors, or issues caused by third-party services.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">WARRANTIES & LIABILITY</h2>
          <p>
            CaveDevelopers will deliver the Services in a professional and timely manner but does not
            guarantee that the website/software will be completely error-free or immune to security threats.
            CaveDevelopers is not responsible for data loss, hacking, downtime, or damages caused by
            misuse, third-party actions, or client-side errors. Our total liability will not exceed the total
            fees paid by the Client for the specific project.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">CONFIDENTIALITY</h2>
          <p>
            Both parties agree to keep all confidential business information private and not disclose it to
            third parties without prior consent.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">TERMINATION</h2>
          <p>
            Either party may terminate the agreement with written notice if the other party breaches these
            Terms. In case of termination, the Client is responsible for payment for all completed work up
            to the termination date.
          </p>
        </div>

        <div>
          <h2 className="text-2------- SEARCH
font-semibold mb-2">FORCE MAJEURE</h2>
          <p>
            CaveDevelopers will not be held liable for delays or failures caused by events beyond its reasonable control, including but not limited to natural disasters, server outages, strikes, or government
            restrictions.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2">UPDATES TO TERMS</h2>
          <p>
            CaveDevelopers reserves the right to update these Terms at any time. The most recent version
            will always be posted on our website: <a href="https://www.cavedevelopers.com/terms" className="text-blue-500 hover:underline">https://www.cavedevelopers.com/terms</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
