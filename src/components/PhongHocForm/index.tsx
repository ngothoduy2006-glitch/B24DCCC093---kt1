import React, { useEffect } from "react";
import { Form, Input, Select, InputNumber, Button, message } from "antd";
import { PhongHoc, LoaiPhong, danhSachNguoiPhuTrach } from "@/models/phonghoc";
import { addPhongHoc, updatePhongHoc, getPhongHocList } from "@/services/PhongHoc";

const { Option } = Select;

interface PhongHocFormProps {
  visible: boolean;
  onCancel: () => void;
  onSuccess: () => void;
  editingPhongHoc?: PhongHoc;
}

const PhongHocForm: React.FC<PhongHocFormProps> = ({
  visible,
  onCancel,
  onSuccess,
  editingPhongHoc,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingPhongHoc) {
      form.setFieldsValue(editingPhongHoc);
    } else {
      form.resetFields();
    }
  }, [editingPhongHoc, form]);

  const onFinish = (values: any) => {
    const phongHoc: PhongHoc = {
      ...values,
    };

    // Validation
    if (!phongHoc.maPhong || !phongHoc.tenPhong || !phongHoc.nguoiPhuTrach || !phongHoc.loaiPhong) {
      message.error("Vui long dien day du thong tin!");
      return;
    }

    if (phongHoc.maPhong.length > 10) {
      message.error("Ma phong toi da 10 ky tu!");
      return;
    }

    if (phongHoc.tenPhong.length > 50) {
      message.error("TTen phong toi da 50 ky tu!");
      return;
    }

    if (phongHoc.soChoNgoi < 10 || phongHoc.soChoNgoi > 200) {
      message.error("So cho ngoi tu 10 den 200!");
      return;
    }

    const list = getPhongHocList();
    const existingMa = list.find(p => p.maPhong === phongHoc.maPhong && (!editingPhongHoc || p.maPhong !== editingPhongHoc.maPhong));
    if (existingMa) {
      message.error("Ma phong da ton tai!");
      return;
    }

    const existingTen = list.find(p => p.tenPhong === phongHoc.tenPhong && (!editingPhongHoc || p.tenPhong !== editingPhongHoc.tenPhong));
    if (existingTen) {
      message.error("TTen phong da ton tai!");
      return;
    }

    if (editingPhongHoc) {
      updatePhongHoc(editingPhongHoc.maPhong, phongHoc);
      message.success("Cap nhat phong hoc thanh cong!");
    } else {
      addPhongHoc(phongHoc);
      message.success("Them phong hoc thanh cong!");
    }

    onSuccess();
    onCancel();
  };

  return (
    <Form form={form} layout="vertical" onFinish={onFinish}>
      <Form.Item
        name="maPhong"
        label="Ma phong"
        rules={[{ required: true, message: "Vui long nhap ma phong!" }]}
      >
        <Input maxLength={10} />
      </Form.Item>
      <Form.Item
        name="tenPhong"
        label="TTen phong"
        rules={[{ required: true, message: "Vui long nhap ten phong!" }]}
      >
        <Input maxLength={50} />
      </Form.Item>
      <Form.Item
        name="nguoiPhuTrach"
        label="Nguoi phu trach"
        rules={[{ required: true, message: "Vui long chon nguoi phu trach!" }]}
      >
        <Select>
          {danhSachNguoiPhuTrach.map((nguoi) => (
            <Option key={nguoi} value={nguoi}>
              {nguoi}
            </Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item
        name="soChoNgoi"
        label="So cho ngoi"
        rules={[{ required: true, message: "Vui long nhap so cho ngoi!" }]}
      >
        <InputNumber min={10} max={200} />
      </Form.Item>
      <Form.Item
        name="loaiPhong"
        label="Loai phong"
        rules={[{ required: true, message: "Vui long chon loai phong!" }]}
      >
        <Select>
          <Option value={LoaiPhong.LY_THUYET}>{LoaiPhong.LY_THUYET}</Option>
          <Option value={LoaiPhong.THUC_HANH}>{LoaiPhong.THUC_HANH}</Option>
          <Option value={LoaiPhong.HOI_TRUONG}>{LoaiPhong.HOI_TRUONG}</Option>
        </Select>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          {editingPhongHoc ? "Cap nhat" : "Them"}
        </Button>
        <Button onClick={onCancel} style={{ marginLeft: 8 }}>
          Huy
        </Button>
      </Form.Item>
    </Form>
  );
};

export default PhongHocForm;
