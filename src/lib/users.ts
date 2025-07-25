import { Venue } from "./types";

export interface User {
  id: string;
  name: string;
  role: 'OWNER' | 'PLANNER' | 'ADMIN'; // 공연장 소유자, 기획자, 서비스 운영자
}

export const users: User[] = [
  { id: 'user-planner-1', name: '박기획', role: 'PLANNER' },
  { id: 'user-manager-1', name: '김사장', role: 'OWNER' },
  { id: 'user-manager-2', name: '이대표', role: 'OWNER' },
  { id: 'user-manager-3', name: '최매니저', role: 'OWNER' },
  { id: 'user-manager-4', name: '정실장', role: 'OWNER' },
  { id: 'user-manager-5', name: '한사장', role: 'OWNER' },
  { id: 'user-admin', name: '관리자', role: 'ADMIN' },
];
