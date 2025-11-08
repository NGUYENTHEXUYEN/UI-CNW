export interface Invoice {
    id: string;          // Mã hóa đơn
    customerName: string; // Tên khách hàng
    date: string;        // Ngày lập hóa đơn
    amount: number;      // Tổng tiền
    status: 'Paid' | 'Pending' | 'Canceled';
}
