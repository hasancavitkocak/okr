import { Mission, Objective, Team, Employee, Role, Period } from '../models/okr.model';

export const mockPeriods: Period[] = [
  {
    id: 'p1',
    name: 'Q4 2025',
    startDate: new Date('2025-10-01'),
    endDate: new Date('2025-12-31'),
    isActive: true
  },
  {
    id: 'p2',
    name: 'Q3 2025',
    startDate: new Date('2025-07-01'),
    endDate: new Date('2025-09-30'),
    isActive: false
  },
  {
    id: 'p3',
    name: 'Q1 2026',
    startDate: new Date('2026-01-01'),
    endDate: new Date('2026-03-31'),
    isActive: false
  }
];

export const mockMissions: Mission[] = [
  {
    id: 'm1',
    title: 'Müşteri Deneyimini Mükemmelleştir',
    description: 'Müşteri memnuniyetini artırarak pazar liderliğini güçlendir',
    periodId: 'p1',
    progress: 65,
    objectives: [
      {
        id: 'o1',
        title: 'Müşteri Memnuniyetini Artır',
        description: 'Q4 2025 için müşteri memnuniyet skorunu yükselt',
        owner: 'Ahmet Yılmaz',
        team: 'Ürün Geliştirme',
        startDate: new Date('2025-10-01'),
        endDate: new Date('2025-12-31'),
        priority: 5,
        progress: 65,
        keyResults: [
          {
            id: 'kr1',
            title: 'NPS skorunu 45\'ten 60\'a çıkar',
            progress: 70,
            owner: 'Ahmet Yılmaz',
            team: 'Ürün Geliştirme',
            startDate: new Date('2025-10-01'),
            endDate: new Date('2025-12-31'),
            priority: 5,
            notes: 'Müşteri anketleri düzenli takip ediliyor',
            status: 'on-track',
            activities: [
              {
                id: 'a1',
                title: 'Müşteri anket sistemi kur',
                description: 'Otomatik anket gönderimi için sistem entegrasyonu',
                owner: 'Can Öztürk',
                team: 'Ürün Geliştirme',
                status: 'done',
                dueDate: new Date('2025-10-15')
              },
              {
                id: 'a2',
                title: 'Aylık NPS raporları hazırla',
                description: 'Her ay sonunda detaylı NPS analizi',
                owner: 'Ahmet Yılmaz',
                team: 'Ürün Geliştirme',
                status: 'in-progress',
                dueDate: new Date('2025-11-30')
              },
              {
                id: 'a2b',
                title: 'Müşteri geri bildirim analizi',
                description: 'Toplanan geri bildirimlerin kategorize edilmesi',
                owner: 'Can Öztürk',
                team: 'Ürün Geliştirme',
                status: 'in-progress',
                dueDate: new Date('2025-11-25')
              }
            ]
          },
          {
            id: 'kr2',
            title: 'Destek yanıt süresini 24 saatten 4 saate düşür',
            progress: 60,
            owner: 'Ayşe Demir',
            team: 'Müşteri Hizmetleri',
            startDate: new Date('2025-10-01'),
            endDate: new Date('2025-12-31'),
            priority: 4,
            notes: 'Yeni chatbot entegrasyonu devam ediyor',
            status: 'on-track',
            activities: [
              {
                id: 'a3',
                title: 'Chatbot entegrasyonu',
                description: 'AI destekli chatbot sistemi kurulumu',
                owner: 'Fatma Çelik',
                team: 'Müşteri Hizmetleri',
                status: 'in-progress',
                dueDate: new Date('2025-11-15')
              },
              {
                id: 'a4',
                title: 'Destek ekibi eğitimi',
                description: 'Hızlı yanıt teknikleri eğitimi',
                owner: 'Ayşe Demir',
                team: 'Müşteri Hizmetleri',
                status: 'done',
                dueDate: new Date('2025-10-20')
              },
              {
                id: 'a4b',
                title: 'Chatbot test senaryoları',
                description: 'Farklı müşteri senaryoları için test',
                owner: 'Fatma Çelik',
                team: 'Müşteri Hizmetleri',
                status: 'in-progress',
                dueDate: new Date('2025-11-18')
              },
              {
                id: 'a4c',
                title: 'Yanıt şablonları güncelleme',
                description: 'Sık sorulan sorular için şablon hazırlama',
                owner: 'Hasan Aydın',
                team: 'Müşteri Hizmetleri',
                status: 'todo',
                dueDate: new Date('2025-11-22')
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'm2',
    title: 'Pazar Liderliğini Güçlendir',
    description: 'Yeni pazarlara giriş ve mevcut pazarda büyüme',
    periodId: 'p1',
    progress: 45,
    objectives: [
      {
        id: 'o2',
        title: 'Pazar Payını Genişlet',
        description: 'Yeni şehirlerde ofis açarak büyüme sağla',
        owner: 'Mehmet Kaya',
        team: 'Satış',
        startDate: new Date('2025-10-01'),
        endDate: new Date('2025-12-31'),
        priority: 5,
        progress: 45,
        keyResults: [
          {
            id: 'kr3',
            title: '3 yeni şehirde ofis aç',
            progress: 33,
            owner: 'Mehmet Kaya',
            team: 'Satış',
            startDate: new Date('2025-10-01'),
            endDate: new Date('2025-12-31'),
            priority: 5,
            notes: '1 ofis açıldı, 2 ofis için görüşmeler devam ediyor',
            status: 'at-risk',
            activities: [
              {
                id: 'a5',
                title: 'İzmir ofis açılışı',
                description: 'İzmir merkez ofis kurulumu ve personel alımı',
                owner: 'Mehmet Kaya',
                team: 'Satış',
                status: 'done',
                dueDate: new Date('2025-10-30')
              },
              {
                id: 'a6',
                title: 'Ankara ofis lokasyon araştırması',
                description: 'Uygun ofis alanı araştırması ve görüşmeler',
                owner: 'Ali Yıldız',
                team: 'Satış',
                status: 'in-progress',
                dueDate: new Date('2025-11-20')
              },
              {
                id: 'a7',
                title: 'Antalya ofis planlama',
                description: 'Antalya ofis için bütçe ve plan hazırlığı',
                owner: 'Zeynep Şahin',
                team: 'Satış',
                status: 'todo',
                dueDate: new Date('2025-12-15')
              },
              {
                id: 'a7b',
                title: 'Ofis lokasyon değerlendirmesi',
                description: 'Potansiyel ofis lokasyonlarının analizi',
                owner: 'Mehmet Kaya',
                team: 'Satış',
                status: 'in-progress',
                dueDate: new Date('2025-11-28')
              }
            ]
          },
          {
            id: 'kr4',
            title: 'Satış gelirini %30 artır',
            progress: 55,
            owner: 'Zeynep Şahin',
            team: 'Satış',
            startDate: new Date('2025-10-01'),
            endDate: new Date('2025-12-31'),
            priority: 5,
            notes: 'Hedefin üzerinde ilerliyoruz',
            status: 'on-track',
            activities: [
              {
                id: 'a8',
                title: 'Yeni satış stratejisi uygula',
                description: 'B2B odaklı satış stratejisi geliştir',
                owner: 'Zeynep Şahin',
                team: 'Satış',
                status: 'in-progress',
                dueDate: new Date('2025-11-30')
              },
              {
                id: 'a9',
                title: 'Kurumsal müşteri portföyü genişlet',
                description: '10 yeni kurumsal müşteri kazanımı',
                owner: 'Ali Yıldız',
                team: 'Satış',
                status: 'in-progress',
                dueDate: new Date('2025-12-20')
              },
              {
                id: 'a9b',
                title: 'Satış sunumu hazırlama',
                description: 'Kurumsal müşteriler için sunum materyali',
                owner: 'Zeynep Şahin',
                team: 'Satış',
                status: 'done',
                dueDate: new Date('2025-11-10')
              },
              {
                id: 'a9c',
                title: 'Müşteri toplantıları planla',
                description: 'Potansiyel müşterilerle görüşme takvimi',
                owner: 'Mehmet Kaya',
                team: 'Satış',
                status: 'in-progress',
                dueDate: new Date('2025-11-30')
              }
            ]
          }
        ]
      }
    ]
  }
];

export const mockTeams: Team[] = [
  {
    id: 't1',
    name: 'Ürün Geliştirme',
    leader: 'Ahmet Yılmaz',
    memberCount: 3,
    completionRate: 68,
    members: ['Ahmet Yılmaz', 'Can Öztürk', 'Deniz Arslan']
  },
  {
    id: 't2',
    name: 'Satış',
    leader: 'Mehmet Kaya',
    memberCount: 3,
    completionRate: 52,
    members: ['Mehmet Kaya', 'Zeynep Şahin', 'Ali Yıldız']
  },
  {
    id: 't3',
    name: 'Müşteri Hizmetleri',
    leader: 'Ayşe Demir',
    memberCount: 3,
    completionRate: 75,
    members: ['Ayşe Demir', 'Fatma Çelik', 'Hasan Aydın']
  }
];

export const mockEmployees: Employee[] = [
  {
    id: 'e1',
    name: 'Ahmet Yılmaz',
    email: 'ahmet@example.com',
    role: 'Yönetici',
    team: 'Ürün Geliştirme',
    status: 'active'
  },
  {
    id: 'e2',
    name: 'Mehmet Kaya',
    email: 'mehmet@example.com',
    role: 'Yönetici',
    team: 'Satış',
    status: 'active'
  },
  {
    id: 'e3',
    name: 'Ayşe Demir',
    email: 'ayse@example.com',
    role: 'Yönetici',
    team: 'Müşteri Hizmetleri',
    status: 'active'
  },
  {
    id: 'e4',
    name: 'Zeynep Şahin',
    email: 'zeynep@example.com',
    role: 'Çalışan',
    team: 'Satış',
    status: 'active'
  },
  {
    id: 'e5',
    name: 'Can Öztürk',
    email: 'can@example.com',
    role: 'Çalışan',
    team: 'Ürün Geliştirme',
    status: 'active'
  },
  {
    id: 'e6',
    name: 'Deniz Arslan',
    email: 'deniz@example.com',
    role: 'Çalışan',
    team: 'Ürün Geliştirme',
    status: 'active'
  },
  {
    id: 'e7',
    name: 'Ali Yıldız',
    email: 'ali@example.com',
    role: 'Çalışan',
    team: 'Satış',
    status: 'active'
  },
  {
    id: 'e8',
    name: 'Fatma Çelik',
    email: 'fatma@example.com',
    role: 'Çalışan',
    team: 'Müşteri Hizmetleri',
    status: 'active'
  },
  {
    id: 'e9',
    name: 'Hasan Aydın',
    email: 'hasan@example.com',
    role: 'Çalışan',
    team: 'Müşteri Hizmetleri',
    status: 'active'
  }
];

export const mockRoles: Role[] = [
  {
    id: 'r1',
    name: 'Admin',
    permissions: {
      createOKR: true,
      deleteOKR: true,
      viewReports: true,
      managePersonnel: true,
      manageTeams: true
    }
  },
  {
    id: 'r2',
    name: 'Yönetici',
    permissions: {
      createOKR: true,
      deleteOKR: true,
      viewReports: true,
      managePersonnel: false,
      manageTeams: true
    }
  },
  {
    id: 'r3',
    name: 'Çalışan',
    permissions: {
      createOKR: true,
      deleteOKR: false,
      viewReports: true,
      managePersonnel: false,
      manageTeams: false
    }
  }
];
