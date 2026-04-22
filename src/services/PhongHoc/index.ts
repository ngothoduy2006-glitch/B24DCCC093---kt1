// services/PhongHoc/index.ts
import { PhongHoc } from "@/models/phonghoc";

const STORAGE_KEY = "phongHocData";

export const getPhongHocList = (): PhongHoc[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    // Init sample data
    const sampleData: PhongHoc[] = [
      {
        maPhong: "PH001",
        tenPhong: "Phong Ly Thuyet A1",
        soChoNgoi: 50,
        loaiPhong: "Ly thuyet" as any,
        nguoiPhuTrach: "Nguyn Van A",
      },
      {
        maPhong: "PH002",
        tenPhong: "Phong Thuc Hanh B1",
        soChoNgoi: 25,
        loaiPhong: "Thuc hanh" as any,
        nguoiPhuTrach: "Tran Thi B",
      },
      {
        maPhong: "PH003",
        tenPhong: "Hoi Truong C1",
        soChoNgoi: 200,
        loaiPhong: "Hoi truong" as any,
        nguoiPhuTrach: "Le Van C",
      },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    return sampleData;
  }
  return JSON.parse(data);
};

export const savePhongHocList = (list: PhongHoc[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
};

export const addPhongHoc = (phongHoc: PhongHoc) => {
  const list = getPhongHocList();
  list.push(phongHoc);
  savePhongHocList(list);
};

export const updatePhongHoc = (maPhong: string, updatedPhongHoc: PhongHoc) => {
  const list = getPhongHocList();
  const index = list.findIndex(p => p.maPhong === maPhong);
  if (index !== -1) {
    list[index] = updatedPhongHoc;
    savePhongHocList(list);
  }
};

export const deletePhongHoc = (maPhong: string) => {
  const list = getPhongHocList();
  const filteredList = list.filter(p => p.maPhong !== maPhong);
  savePhongHocList(filteredList);
};

export const getPhongHocByMa = (maPhong: string): PhongHoc | undefined => {
  const list = getPhongHocList();
  return list.find(p => p.maPhong === maPhong);
};
