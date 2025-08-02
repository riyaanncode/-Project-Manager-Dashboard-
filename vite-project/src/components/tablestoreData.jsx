// import React, { useState } from "react";
// import { useAtomValue } from "jotai";
// import { projectListAtom } from "../store/projectAtom";
// import { Table, Input } from "antd";

// const TablestoreData = () => {
//   const projects = useAtomValue(projectListAtom);
//   const [searchText, setSearchText] = useState("");

//   const filteredData = projects.filter((item) =>
//     item.username.toLowerCase().includes(searchText.toLowerCase())
//   );

//   const columns = [
//     {
//       title: "Username",
//       dataIndex: "username",
//       key: "username",
//       sorter: (a, b) => a.username.localeCompare(b.username),
//     },
//     {
//       title: "Gender",
//       dataIndex: "gender",
//       key: "gender",
//       filters: [
//         { text: "Male", value: "male" },
//         { text: "Female", value: "female" },
//         { text: "Other", value: "other" },
//       ],
//       onFilter: (value, record) => record.gender === value,
//     },
//     {
//       title: "Phone",
//       dataIndex: "phone",
//       key: "phone",
//     },
//     {
//       title: "State",
//       dataIndex: "state",
//       key: "state",
//     },
//     {
//       title: "Country",
//       dataIndex: "country",
//       key: "country",
//     },
//   ];

//   return (
//     <div>
//       <Input
//         placeholder="Search by username"
//         value={searchText}
//         onChange={(e) => setSearchText(e.target.value)}
//         className="mb-4 w-64"
//       />
//       <Table
//         columns={columns}
//         dataSource={filteredData}
//         pagination={{ pageSize: 5 }}
//       />
//     </div>
//   );
// };

// export default TablestoreData;

import React, { useState } from "react";
import { useAtomValue } from "jotai";
import { projectListAtom } from "../store/projectAtom";
import { Table, Input, Button, Space, Popconfirm, message } from "antd";

const TablestoreData = () => {
  const projects = useAtomValue(projectListAtom);
  const [searchText, setSearchText] = useState("");

  const [tableData, setTableData] = useState(projects);

  const filteredData = tableData.filter((item) =>
    item.username.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleDelete = (key) => {
    const updatedData = tableData.filter((item) => item.key !== key);
    setTableData(updatedData);
    message.success("User deleted");
  };

  const handleEdit = (record) => {
    // You can implement modal or inline editing here
    console.log("Edit record:", record);
    message.info("Edit feature not implemented yet");
  };

  const columns = [
    {
      title: "Username",
      dataIndex: "username",
      key: "username",
      sorter: (a, b) => a.username.localeCompare(b.username),
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
      filters: [
        { text: "Male", value: "male" },
        { text: "Female", value: "female" },
        { text: "Other", value: "other" },
      ],
      onFilter: (value, record) => record.gender === value,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "State",
      dataIndex: "state",
      key: "state",
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
    },
    {
      title: "Actions",
      key: "actions",
      render: (text, record) => (
        <Space size="middle">
          <Button
            type=""
            onClick={() => handleEdit(record)}
            className="bg-white text-green-600 border border-green-600 hover:text-green-700"
          >
            <i className="ri-edit-box-fill"></i>
          </Button>
          <Popconfirm
            title="Are you sure to delete this user?"
            onConfirm={() => handleDelete(record.key)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary" danger>
              {/* Delete */}
              <i class="ri-delete-bin-line"></i>
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Input
        placeholder="Search by username"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="mb-4 w-64"
      />
      <Table
        columns={columns}
        dataSource={filteredData}
        pagination={{ pageSize: 5 }}
        rowKey="key"
      />
    </div>
  );
};

export default TablestoreData;
