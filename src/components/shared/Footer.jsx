import React from "react";


const Footer = () => {
  return (
    <footer className="mt-10 border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h1 className="text-xl font-bold">Job Portal</h1>
            <p className="mt-2 text-sm text-gray-600">
              Find jobs, apply easily, and build your career.
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-semibold">Quick Links</h2>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Home</li>
              <li>Jobs</li>
              <li>Browser</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-semibold">Contact</h2>
            <p className="text-sm text-gray-600">Email: support@jobportal.com</p>
            <p className="text-sm text-gray-600">Phone: +91 99999 99999</p>
          </div>
        </div>

        <div className="mt-8 border-t pt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Job Portal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;