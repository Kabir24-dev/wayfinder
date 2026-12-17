export type Employee = {
  id: string;
  name: string;
  role: string;
  department: "Design" | "Engineering" | "HR";
  email: string;
};

export const employees: Employee[] = [
  { id: "1", name: "Aman Sharma", role: "App Developer", department: "Engineering", email: "aman@example.com" },
  { id: "2", name: "Priya Verma", role: "UI Designer", department: "Design", email: "priya@example.com" },
  { id: "3", name: "Rahul Singh", role: "Backend Developer", department: "Engineering", email: "rahul@example.com" },
  { id: "4", name: "Neha Gupta", role: "HR Manager", department: "HR", email: "neha@example.com" },
  { id: "5", name: "Simran Kaur", role: "Product Designer", department: "Design", email: "simran@example.com" },
];