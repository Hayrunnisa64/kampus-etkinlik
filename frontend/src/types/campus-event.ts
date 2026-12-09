export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string; // API formatı: "GG-AA-YYYY"
  time: string;
  location: string;
  description: string;
  owner: string; // etkinliği oluşturan kullanıcının _id'si
  image?: string;
}

// Formun verisi: CampusEvent gibi ama _id/owner yok, input hep metin verir
export interface EventFormData {
  title: string;
  category: Category | "";
  capacity: string;
  date: string; // input formatı: "YYYY-AA-GG"
  time: string;
  location: string;
  description: string;
  image?: string;
}

// Her alana en fazla bir hata mesajı
export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;

// API'ye gönderilen gövde (POST / PATCH)
export type EventPayload = Omit<CampusEvent, "_id" | "owner" | "image">;