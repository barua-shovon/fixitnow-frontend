export type LoginState = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
  };
};

type IUser = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    user: {
      id: string;
      name: string;
      email: string;
      activeStatus: string;
      role: string;
      createdAt: string;
      updatedAt: string;
    };
  };
};

export type NavbarProps = {
  user: IUser;
};

export type createProfileState = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    id: string;
    image: string;
    skills: string[];
    pricing: string;
    experience: number;
    createdAt: string;
    updatedAt: string;
    userId: string;
  };
};

export type Category = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

export type Technician = {
  id: string;
  image: string | null;
  skills: string[];
  pricing: string;
  experience: number;
  createdAt: string;
  updatedAt: string;
  userId: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  categoryId: string;
  technicianId: string;
  category: Category;
  technician: Technician;
};

export type ReviewCardProps = {
  name: string;
  rating: number;
  comment: string;
  image?: string | null;
  subtitle?: string; // e.g. "Verified customer"
  date?: string; // e.g. review.createdAt
};

export type Review = {
  id: string;
  rating: number;
  comment: string;
  bookingId: string;
  serviceId: string;
  userId: string;
};

export type BookingStatus =
  | "REQUESTED"
  | "ACCEPTED"
  | "DECLINED"
  | "PAID"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type Slot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  createdAt: string;
  updatedAt: string;
  technicianId: string;
};

export type Booking = {
  id: string;
  description: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  userId: string;
  serviceId: string;
  technicianId: string;
  slotId: string;
  slot: Slot;
  service: Omit<Service, "category" | "technician">;
};

export type TechnicianBooking = Booking & {
  user: {
    name: string;
    email: string;
  };
};

export type TechnicianAvailability = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  createdAt: string;
  updatedAt: string;
  technicianId: string;
};

export type availability = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    id: string;
    date: string;
    startTime: string;
    endTime: string;
    isBooked: boolean;
    createdAt: string;
    updatedAt: string;
    technicianId: string;
  };
};

export type User = {
  id: string;
  name: string;
  email: string;
  activeStatus: "ACTIVE" | "BLOCKED";
  role: "CUSTOMER" | "TECHNICIAN" | "ADMIN";
  createdAt: string;
  updatedAt: string;
};
 