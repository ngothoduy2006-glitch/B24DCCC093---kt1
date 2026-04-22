// models/phonghoc/index.ts

export enum LoaiPhong {
  LY_THUYET = "Ly thuyet",
  THUC_HANH = "Thuc hanh",
  HOI_TRUONG = "Hoi truong",
}

export interface PhongHoc {
  maPhong: string;
  tenPhong: string;
  soChoNgoi: number;
  loaiPhong: LoaiPhong;
  nguoiPhuTrach: string;
}

export const danhSachNguoiPhuTrach = [
  "Nguyen Van A",
  "Tran Thanh B",
  "Le Van C",
  "Pham Thanh D",
  "Hoang Van E",
];
