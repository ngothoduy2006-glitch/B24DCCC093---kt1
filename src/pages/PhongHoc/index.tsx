import React, { useState, useEffect } from "react";
import { Table, Button, Input, Select, Modal, message, Popconfirm } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { PhongHoc, LoaiPhong, danhSachNguoiPhuTrach } from "@/models/phonghoc";
import { getPhongHocList, deletePhongHoc } from "@/services/PhongHoc";
import PhongHocForm from "@/components/PhongHocForm";

const { Option } = Select;
const { Search } = Input;

const PhongHocPage: React.FC = () => {
  const [phongHocList, setPhongHocList] = useState<PhongHoc[]>([]);
  const [filteredList, setFilteredList] = useState<PhongHoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [editingPhongHoc, setEditingPhongHoc] = useState<PhongHoc | undefined>();
  const [searchText, setSearchText] = useState("");
  const [loaiPhongFilter, setLoaiPhongFilter] = useState<string>("");
  const [nguoiPhuTrachFilter, setNguoiPhuTrachFilter] = useState<string>("");

  const loadData = () => {
    setLoading(true);
    const list = getPhongHocList();
    setPhongHocList(list);
    setFilteredList(list);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    let filtered = phongHocList;

    if (searchText) {
      filtered = filtered.filter(
        (p) =>
          p.maPhong.toLowerCase().includes(searchText.toLowerCase()) ||
          p.tenPhong.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (loaiPhongFilter) {
      filtered = filtered.filter((p) => p.loaiPhong === loaiPhongFilter);
    }

    if (nguoiPhuTrachFilter) {
      filtered = filtered.filter((p) => p.nguoiPhuTrach === nguoiPhuTrachFilter);
    }

    // S?p x?p theo s? ch? ng?i
    filtered = filtered.sort((a, b) => a.soChoNgoi - b.soChoNgoi);

    setFilteredList(filtered);
  }, [phongHocList, searchText, loaiPhongFilter, nguoiPhuTrachFilter]);

  const handleAdd = () => {
    setEditingPhongHoc(undefined);
    setFormVisible(true);
  };

  const handleEdit = (record: PhongHoc) => {
    setEditingPhongHoc(record);
    setFormVisible(true);
  };

  const handleDelete = (maPhong: string) => {
    const phongHoc = phongHocList.find(p => p.maPhong === maPhong);
    if (phongHoc && phongHoc.soChoNgoi >= 30) {
      message.error("Chi duoc xoa phong co duoi 30 cho ngoi!");
      return;
    }

    deletePhongHoc(maPhong);
    message.success(" phong hoc thanh cong!");
    loadData();
  };

  const handleFormSuccess = () => {
    loadData();
  };

  const columns = [
    {
      title: "Ma phong",
      dataIndex: "maPhong",
      key: "maPhong",
    },
    {
      title: "Ten phong",
      dataIndex: "tenPhong",
      key: "tenPhong",
    },
    {
      title: "So cho ngoi",
      dataIndex: "soChoNgoi",
      key: "soChoNgoi",
      sorter: (a: PhongHoc, b: PhongHoc) => a.soChoNgoi - b.soChoNgoi,
    },
    {
      title: "Loai phong",
      dataIndex: "loaiPhong",
      key: "loaiPhong",
    },
    {
      title: "Nguoi phu trach",
      dataIndex: "nguoiPhuTrach",
      key: "nguoiPhuTrach",
    },
    {
      title: "Thao tac",
      key: "action",
      render: (text: string, record: PhongHoc) => (
        <>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            style={{ marginRight: 8 }}
          >
            Sua
          </Button>
          <Popconfirm
            title="Ban co chac muon xoa phong hoc nay?"
            onConfirm={() => handleDelete(record.maPhong)}
            okText="Co"
            cancelText="Khong"
          >
            <Button icon={<DeleteOutlined />} danger>
              Xoa
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <div>
      <h1>Quan ly phong hoc</h1>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Them phong hoc
        </Button>
      </div>
      <div style={{ marginBottom: 16, display: "flex", gap: 16 }}>
        <Search
          placeholder="Tim kiem theo ma phong hoac ten phong"
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
        />
        <Select
          placeholder="Loc theo loai phong"
          onChange={(value: string) => setLoaiPhongFilter(value)}
          allowClear
          style={{ width: 200 }}
        >
          <Option value={LoaiPhong.LY_THUYET}>{LoaiPhong.LY_THUYET}</Option>
          <Option value={LoaiPhong.THUC_HANH}>{LoaiPhong.THUC_HANH}</Option>
          <Option value={LoaiPhong.HOI_TRUONG}>{LoaiPhong.HOI_TRUONG}</Option>
        </Select>
        <Select
          placeholder="Loc theo nguoi phu trach"
          onChange={(value: string) => setNguoiPhuTrachFilter(value)}
          allowClear
          style={{ width: 200 }}
        >
          {danhSachNguoiPhuTrach.map((nguoi) => (
            <Option key={nguoi} value={nguoi}>
              {nguoi}
            </Option>
          ))}
        </Select>
      </div>
      <Table
        columns={columns}
        dataSource={filteredList}
        rowKey="maPhong"
        loading={loading}
      />
      <Modal
        title={editingPhongHoc ? "Chinh sua phong hoc" : "Them phong hoc"}
        visible={formVisible}
        onCancel={() => setFormVisible(false)}
        footer={null}
      >
        <PhongHocForm
          visible={formVisible}
          onCancel={() => setFormVisible(false)}
          onSuccess={handleFormSuccess}
          editingPhongHoc={editingPhongHoc}
        />
      </Modal>
    </div>
  );
};

export default PhongHocPage;
