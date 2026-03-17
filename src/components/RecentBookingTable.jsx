import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';

// 1. البيانات الأصلية من الكود الأول
const bookings = [
    { id: 1, name: 'عبدالله الفهيد', avatar: 'https://i.pravatar.cc/40?u=1', passport: 'K1234567', package: 'العمرة الذهبية', date: '2026-03-05', status: 'Paid', amount: '2,500 ريال' },
    { id: 2, name: 'فاطمة الزهراني', avatar: 'https://i.pravatar.cc/40?u=2', passport: 'M7654321', package: 'باقة رمضان', date: '2026-03-04', status: 'Pending', amount: '4,800 ريال' },
    { id: 3, name: 'خالد الغامدي', avatar: 'https://i.pravatar.cc/40?u=3', passport: 'P9871234', package: 'العمرة الاقتصادية', date: '2026-03-04', status: 'Paid', amount: '1,800 ريال' },
    { id: 4, name: 'سارة المطيري', avatar: 'https://i.pravatar.cc/40?u=4', passport: 'L5556677', package: 'العمرة الذهبية', date: '2026-03-02', status: 'Paid', amount: '  ريال 2500' },
];

const columns = [
        { id: 'amount', label: 'المبلغ', minWidth: 120, align: 'right' },
        { id: 'status', label: 'الحالة', minWidth: 120, align: 'right' },
        { id: 'date', label: 'التاريخ', minWidth: 120, align: 'right' },
        { id: 'package', label: 'اسم الباقة', minWidth: 150, align: 'right' },
        { id: 'passport', label: 'رقم الجواز', minWidth: 100, align: 'right' },
    { id: 'name', label: 'اسم الحاج', minWidth: 140, align: 'right' },
    
    
   
   
];

// مكون الحالة (Badge) بتنسيق MUI
const StatusBadge = ({ status }) => {
    const isPaid = status === 'Paid';
    return (
        <Box
            component="span"
            sx={{
                px: 1.5,
                py: 0.5,
                fontSize: '0.75rem',
                fontWeight: 'bold',
                borderRadius: '50px',
                backgroundColor: isPaid ? '#dcfce7' : '#ffedd5',
                color: isPaid ? '#16a34a' : '#ea580c',
                display: 'inline-block'
            }}
        >
            {isPaid ? 'مدفوع' : 'قيد الانتظار'}
        </Box>
    );
};

export default function StickyHeadTable() {
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    return (
        <Paper sx={{ width: '100%', overflow: 'hidden', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
            <TableContainer sx={{ maxHeight: 440, direction: 'rtl' }}>
                <Table stickyHeader aria-label="bookings table">
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.align}
                                    sx={{
                                        backgroundColor: '#c3bebe',
                                        color: '#6b7280',
                                        fontWeight: '600',
                                        borderBottom: '1px solid #f3f4f6'
                                    }}
                                >
                                    {column.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {bookings
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((row) => (
                                <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                                    {columns.map((column) => {
                                        const value = row[column.id];
                                        return (
                                            <TableCell key={column.id} align={column.align} sx={{ py: 2 }}>
                                                {column.id === 'name' ? (
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                        <Box component="span" sx={{ fontWeight: '600', color: '#dce3ef' }}>
                                                            {value}
                                                        </Box>
                                                        <Avatar src={row.avatar} sx={{ width: 32, height: 32 }} />
                                                        
                                                    </Box>
                                                ) : column.id === 'status' ? (
                                                    <StatusBadge status={value} />
                                                ) : column.id === 'amount' ? (
                                                    <Box component="span" sx={{ fontWeight: 'bold', color: '#dce3ef' }}>
                                                        {value}
                                                    </Box>
                                                ) : (
                                                    <Box component="span" sx={{ color: '#dce3ef' }}>
                                                        {value}
                                                    </Box>
                                                )}
                                            </TableCell>
                                        );
                                    })}
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={bookings.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                labelRowsPerPage="صفوف لكل صفحة:"
                sx={{ direction: 'rtl' }}
            />
        </Paper>
    );
}