import COLORS from "../constants/colors";

export const notices = [
  { id: 1, tag: "긴급", title: "2026년 1분기 전사 회의 일정 안내", date: "03.12", urgent: true },
  { id: 2, tag: "공지", title: "사무실 에어컨 점검 안내 (3/15)",   date: "03.11", urgent: false },
  { id: 3, tag: "공지", title: "사내 복지 포인트 사용 기한 안내",  date: "03.10", urgent: false },
  { id: 4, tag: "일반", title: "보안 교육 이수 대상자 공지",       date: "03.09", urgent: false },
];

export const initialApprovals = [
  { id: 1, title: "3월 출장비 정산 요청",   from: "김민준", fromColor: COLORS.indigo,  status: "대기", date: "오늘"  },
  { id: 2, title: "연차 휴가 신청 (3/18)", from: "이서연", fromColor: COLORS.pink,    status: "대기", date: "오늘"  },
  { id: 3, title: "비품 구매 결재",         from: "박지호", fromColor: COLORS.amber,   status: "승인", date: "03.11" },
  { id: 4, title: "외부 교육 참가 신청",   from: "최예은", fromColor: COLORS.emerald, status: "반려", date: "03.10" },
];

export const messages = [
  { id: 1, from: "김민준", color: COLORS.indigo,  text: "출장비 정산 결재 부탁드립니다.",          time: "10:32" },
  { id: 2, from: "이서연", color: COLORS.pink,    text: "연차 신청 확인 부탁드려요.",              time: "09:55" },
  { id: 3, from: "박지호", color: COLORS.amber,   text: "오늘 점심 같이 드실 분 계신가요?",        time: "09:20" },
  { id: 4, from: "최예은", color: COLORS.emerald, text: "자료 공유드렸습니다. 확인해주세요.",      time: "어제"  },
];

export const schedule = [
  { id: 1, time: "10:00", title: "팀 주간 스탠드업",     color: COLORS.indigo, duration: "30분" },
  { id: 2, time: "14:00", title: "신규 프로젝트 킥오프", color: COLORS.pink,   duration: "2시간" },
  { id: 3, time: "16:30", title: "보안교육 이수",         color: COLORS.amber,  duration: "1시간" },
];

export const stats = [
  { label: "미결 결재",      value: 2, color: COLORS.indigo  },
  { label: "읽지 않은 쪽지", value: 5, color: COLORS.pink    },
  { label: "오늘 일정",      value: 3, color: COLORS.amber   },
  { label: "남은 연차",      value: 8, color: COLORS.emerald },
];

const mockData = {
  notices,
  initialApprovals,
  messages,
  schedule,
  stats,
};

export default mockData;
