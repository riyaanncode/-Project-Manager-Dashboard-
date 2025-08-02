import React, { useState } from 'react';
import WelcomeToDashboard from '../assets/WelcomeToDashboard.png';
import ProjectFormModal from './formPage'; // Your form modal component
import TablestoreData from './tablestoreData'; // Table component
import { Modal } from 'antd';

const Dashboard = () => {
  const [modalVisible, setModalVisible] = useState(false); // Form modal
  const [dataModalVisible, setDataModalVisible] = useState(false); // Table modal

  return (
    <div className="min-h-screen bg-[#f8f9fa] p-6 font-sans shadow-md rounded-xl ml-[83px] w-[90%]">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div className="text-2xl font-bold text-gray-800">Project Manager Dashboard</div>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
          Welcome Riya Pandey
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1 bg-white shadow-md rounded-xl p-5 space-y-5">
          <div>
            <p className="text-sm text-gray-500">Project Name</p>
            <h2 className="text-lg font-semibold">Project Manager Dashboard</h2>
          </div>

          <div>
            <p className="text-sm text-gray-500">Owner</p>
            <h2 className="text-lg font-semibold">Riya Pandey</h2>
          </div>

          <div>
            <p className="text-sm text-gray-500">Start Date</p>
            <p className="text-md font-medium">3 August 2025</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Due Date</p>
            <p className="text-md font-medium">3 August 2025</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p className="text-md font-medium">(Active, Completed, Delayed)</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Welcome Card */}
          <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-6 rounded-xl flex justify-between items-center shadow-md">
            <div>
              <h1 className="text-2xl font-bold text-pink-800">Welcome</h1>
              <p className="text-sm text-pink-700">Glad to have you back, Riya Pandey!</p>
            </div>
            <img src={WelcomeToDashboard} alt="Welcome" className="w-32 md:w-48" />
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 🟥 FORM TRIGGER */}
            <div
              onClick={() => setModalVisible(true)}
              className="cursor-pointer bg-[#bc4bde91] rounded-xl p-5 text-white shadow-lg hover:shadow-xl transition"
            >
              <p className="text-lg font-semibold mb-3">Click Here and fill Form</p>
              <img
                src="https://cdn-icons-png.flaticon.com/512/3095/3095583.png"
                alt="Form"
                className="w-24 mx-auto"
              />
            </div>

            {/* 🟦 DATA TABLE TRIGGER */}
            <div
              onClick={() => setDataModalVisible(true)}
              className="cursor-pointer bg-blue-600 rounded-xl p-5 text-white shadow-lg hover:shadow-xl transition"
            >
              <p className="text-lg font-semibold mb-3">Check your Data</p>
              <img
                src="https://cdn-icons-png.flaticon.com/512/3095/3095583.png"
                alt="Data"
                className="w-24 mx-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ✅ FORM MODAL */}
      <ProjectFormModal visible={modalVisible} onCancel={() => setModalVisible(false)} />

      {/* ✅ TABLE MODAL */}
      <Modal
        title="Project Data"
        visible={dataModalVisible}
        onCancel={() => setDataModalVisible(false)}
        footer={null}
        width={1000}
      >
        <TablestoreData />
      </Modal>
    </div>
  );
};

export default Dashboard;
