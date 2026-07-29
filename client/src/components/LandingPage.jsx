import React, { useRef } from "react";
import {
  FaTasks,
  FaFileUpload,
  FaUserCheck,
  FaCheckCircle,
  FaTimesCircle,
  FaUsers,
} from "react-icons/fa";

const LandingPage = ({ onLogin, onSignup }) => {
  const featuresRef = useRef(null);
  const adminRef = useRef(null);
  const employeeRef = useRef(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= NAVBAR ================= */}
      <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
          <div>
            <h1
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-3xl font-bold text-blue-600 cursor-pointer"
            >
              WorkManager
            </h1>
          </div>

          <ul className="hidden md:flex gap-10 text-gray-700 font-medium">
            <li
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-blue-600 cursor-pointer transition"
            >
              Home
            </li>

            <li
              onClick={() =>
                featuresRef.current?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="hover:text-blue-600 cursor-pointer transition"
            >
              Features
            </li>

            <li
              onClick={() =>
                adminRef.current?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="hover:text-blue-600 cursor-pointer transition"
            >
              Admin
            </li>

            <li
              onClick={() =>
                employeeRef.current?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="hover:text-blue-600 cursor-pointer transition"
            >
              Employees
            </li>
          </ul>

          <div className="flex gap-4">
            <button
              onClick={onLogin}
              className="px-5 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition"
            >
              Login
            </button>

            <button
              onClick={onSignup}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}

      <section className="max-w-5xl mx-auto px-8 py-28 flex flex-col items-center justify-center text-center">
        <p className="uppercase tracking-widest text-blue-600 font-semibold mb-4">
          Employee Management System
        </p>

        <h1 className="text-6xl font-extrabold leading-tight text-gray-900">
          Manage Tasks.
          <br />
          Share Documents.
          <br />
          <span className="text-blue-600">Get Work Done.</span>
        </h1>

        <p className="mt-8 max-w-3xl text-gray-600 text-lg leading-8">
          A simple employee management platform where admins assign tasks,
          upload documents and monitor progress while employees accept tasks,
          complete work and stay productive.
        </p>

        <div className="mt-10 flex justify-center gap-5 flex-wrap">
          {/* Buttons */}
        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section ref={featuresRef} className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center">
            Everything You Need
          </h2>

          <p className="text-center text-gray-500 mt-3 mb-14">
            Powerful features for admins and employees.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FaTasks />}
              title="Task Assignment"
              desc="Admins can create and assign tasks with deadlines."
            />

            <FeatureCard
              icon={<FaFileUpload />}
              title="Document Sharing"
              desc="Upload offer letters, policies and important files."
            />

            <FeatureCard
              icon={<FaUsers />}
              title="Employee Management"
              desc="Manage every employee from one dashboard."
            />

            <FeatureCard
              icon={<FaUserCheck />}
              title="Accept Tasks"
              desc="Employees can instantly accept assigned work."
            />

            <FeatureCard
              icon={<FaCheckCircle />}
              title="Mark Completed"
              desc="Update completed work with a single click."
            />

            <FeatureCard
              icon={<FaTimesCircle />}
              title="Mark Failed"
              desc="Employees can report failed or incomplete tasks."
            />
          </div>
        </div>
      </section>

      {/* ================= ADMIN ================= */}

      <section ref={adminRef} className="py-24">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-black">
              Built For Admins
            </h2>

            <p className="text-black leading-8">
              Stay in complete control of your organization by assigning tasks,
              monitoring employee progress and sharing important company
              documents.
            </p>
            <ul className="mt-8 space-y-4 text-gray-700">
              <li>✔ Create Tasks</li>

              <li>✔ Assign Employees</li>

              <li>✔ Upload Documents</li>

              <li>✔ Track Task Status</li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-3xl h-96 flex items-center justify-center shadow-lg">
            <span className="text-2xl text-blue-600 font-bold">
              Admin Illustration
            </span>
          </div>
        </div>
      </section>

      {/* ================= EMPLOYEE ================= */}

      <section ref={employeeRef} className="bg-white py-24">
        {" "}
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="bg-blue-50 rounded-3xl h-96 flex items-center justify-center shadow-lg">
            <span className="text-2xl text-blue-600 font-bold">
              Employee Illustration
            </span>
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6 text-black">
              Built For Employees
            </h2>

            <p className="leading-8 text-black">
              View assigned work, accept tasks, mark them completed or failed
              and access all important documents from one place.
            </p>

            <ul className="mt-8 space-y-4 text-gray-600">
              <li>✔ View Assigned Tasks</li>

              <li>✔ Accept Tasks</li>

              <li>✔ Mark Completed</li>

              <li>✔ Mark Failed</li>

              <li>✔ Download Documents</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="py-20">
        <div className="max-w-6xl mx-auto rounded-3xl bg-blue-600 px-10 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">
            Ready to Simplify Employee Management?
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Manage employees, assign work and collaborate effortlessly.
          </p>

          <button
            onClick={onSignup}
            className="mt-8 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between">
          <div>
            <h2 className="text-3xl font-bold">WorkManager</h2>

            <p className="text-gray-400 mt-3">
              Employee Management made simple.
            </p>
          </div>

          <div className="mt-8 md:mt-0 ">
            <h3 className="font-semibold mb-3">Quick Links</h3>

            <p
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-400 hover:text-white cursor-pointer transition mb-2"
            >
              Home
            </p>

            <p
              onClick={() =>
                featuresRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-gray-400 hover:text-white cursor-pointer transition mb-2"
            >
              Features
            </p>

            <p
              onClick={() =>
                adminRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-gray-400 hover:text-white cursor-pointer transition mb-2"
            >
              Admin
            </p>

            <p
              onClick={() =>
                employeeRef.current?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-gray-400 hover:text-white cursor-pointer transition"
            >
              Employees
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition duration-300">
    <div className="text-4xl text-blue-600 mb-5">{icon}</div>
    <h3 className="text-2xl font-bold mb-3">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export default LandingPage;

