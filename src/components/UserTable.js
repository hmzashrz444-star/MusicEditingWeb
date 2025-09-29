'use client';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import { svgImages } from '@/assets/utils/utils';
import { MenuItem, Select } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { UpdateUser } from '@/firebase/updateUser/updateUser';
import { setIsUserUpdate, setLoader } from '@/redux/Slice';

// Custom styled table cell
const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: '#363636',
        color: '#E3E3E3',
        borderColor: '#6e6e6e',
        fontWeight:500,
        fontSize: 16,

    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
        color: '#E3E3E3'
    },
}));

// Custom styled table row
const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: '#444444',
    },
    '&:nth-of-type(even)': {
        backgroundColor: '#535353',
    },
    'td,th': {
        borderColor: '#6e6e6e'
    },
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

// Function to create data rows
function createData(name, calories, fat, carbs, protein, x, y) {
    return { name, calories, fat, carbs, protein, x, y };
}

// Sample data for the table
const nutritionData = [
    createData('Frozen yoghurt', 159, 6.0, 24, 4.0, 'active', 4),
    createData('Ice cream sandwich', 237, 9.0, 37, 4.3, 'active', 3),
    createData('Eclair', 262, 16.0, 24, 6.0, 'active', 23),
    createData('Cupcake', 305, 3.7, 67, 4.3, 'active', 4.3),
];

// Main NutritionTable component
const UserTable = () => {
    const tableHeadRef = React.useRef(null)
    const { usersList, isUserUpdate } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const [tableHeaderHeight, setTableHeaderHeight] = React.useState(0)
    const [screenWidth, setScreenWidth] = React.useState(window.innerWidth);
    const dropdownOptions = [
        { value: 'active', label: 'Active' },
        { value: 'inActive', label: 'Inactive' },
        { value: 'waitingForApproval', label: 'Waiting for approval' },
    ]
    const [selectedStatus, setSelectedStatus] = React.useState(usersList?.map((user) => { return { value: user.userStatus } }))
    const [usersData, setUsersData] = React.useState(usersList || [])
    const [updateStatus, setUpdatedStatus] = React.useState(null)


    const handleResize = () => {
        setScreenWidth(window.innerWidth);
    };

    const handleChangeStatus = (uid, value, index) => {
        setUpdatedStatus({ uid: uid, userStatus: value })
        // const updatedStatuses = [...selectedStatus]
        // updatedStatuses[index].value = value
        // setSelectedStatus(updatedStatuses)
    }

    const updateUser = async () => {
        dispatch(setLoader(true))
        await UpdateUser(updateStatus.uid, updateStatus.userStatus, () => dispatch(setIsUserUpdate(!isUserUpdate)))
        dispatch(setLoader(false))
    }

    React.useEffect(() => {
        if (tableHeadRef.current) {
            setTableHeaderHeight(tableHeadRef.current?.offsetHeight)
        }
    }, [screenWidth])

    React.useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    React.useEffect(() => {
        if (usersList.length > 0) {
            setSelectedStatus(usersList?.map((user) => { return { value: user.userStatus } }))
            setUsersData(usersList)
        }
    }, [usersList])

    React.useEffect(() => {
        if (updateStatus) {
            updateUser()
        }
    }, [updateStatus])

    return (
        <TableContainer sx={{
            borderRadius:0,
            maxHeight: '77vh', width: '100%', margin: 'auto', backgroundColor: '#000',overflow: 'scroll',
            '&::-webkit-scrollbar': {
                width: '8px',
                height: '0px',
            },
            '&::-webkit-scrollbar-track': {
                background: 'transparent',
                marginTop: `${tableHeaderHeight}px`
            },
            '&::-webkit-scrollbar-thumb': {
                background: 'linear-gradient(164.61deg, #3220E5 -13%, #5733E5 11%, #7033DB 38.44%, #8539DC 54.91%, #7B24C0 68.27%, #972DCA 84.74%, #80009C 104.75%)',
                borderRadius: '10px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
                background: 'linear-gradient(164.61deg, #3220E5 -13%, #5733E5 11%, #7033DB 38.44%, #8539DC 54.91%, #7B24C0 68.27%, #972DCA 84.74%, #80009C 104.75%)',
            },
        }} component={Paper}>
            <Table sx={{ maxWidth: '100%' }} stickyHeader>
                <TableHead ref={tableHeadRef}>
                    <TableRow>
                        <StyledTableCell align="center">First Name</StyledTableCell>
                        <StyledTableCell align="center">Last Name</StyledTableCell>
                        <StyledTableCell align="center">Email</StyledTableCell>
                        <StyledTableCell align="center">Date</StyledTableCell>
                        <StyledTableCell align="center">User Status</StyledTableCell>
                        {/* <StyledTableCell align="center">Delete User</StyledTableCell> */}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {usersData?.map((row, index) => (
                        <StyledTableRow key={index}>
                            <StyledTableCell align="center" component="th" scope="row">
                                {row?.name?.split(' ')[0]}
                            </StyledTableCell>
                            <StyledTableCell align="center">{row?.name?.split(' ')[1] ? row?.name?.split(' ')[1] : '-'}</StyledTableCell>
                            <StyledTableCell align="center">{row?.email}</StyledTableCell>
                            <StyledTableCell align="center">{moment(row.createdAt).format('DD/MMM/YYYY')}</StyledTableCell>
                            <StyledTableCell sx={{ width: '10%' }} align="center">
                                <Select
                                    value={selectedStatus?.[index]?.value}
                                    onChange={(event) => handleChangeStatus(row?.uid, event.target.value, index)}
                                    sx={{
                                        width: '100%',
                                        '& .MuiOutlinedInput-notchedOutline': {
                                            border: 'none',
                                        },
                                        '& .MuiSelect-select': {
                                            padding: '0px 0px',
                                        },
                                        backgroundColor: 'transparent',
                                        color: selectedStatus?.[index]?.value == 'active' ? '#34E955' : selectedStatus?.[index]?.value == 'inActive' ? '#F8E237' : selectedStatus?.[index]?.value == 'waitingForApproval' ? '#FF702D' : '#E3E3E3',
                                    }}
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                bgcolor: '#444444',
                                            }
                                        },
                                        MenuListProps: {
                                            sx: {
                                                padding: 0,
                                            }
                                        }
                                    }}
                                >
                                    {dropdownOptions.map(option => (
                                        <MenuItem
                                            key={option.value}
                                            value={option.value}
                                            sx={{
                                                backgroundColor: '#444444',
                                                color: '#fff',
                                                '&:hover': {
                                                    backgroundColor: '#535353',
                                                },
                                                '&.Mui-selected': {
                                                    backgroundColor: '#535353',
                                                    '&:hover': {
                                                        backgroundColor: '#535353',
                                                    },
                                                },
                                            }}
                                        >
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </StyledTableCell>
                            {/* <StyledTableCell align="center">
                                <Image alt='icon' style={{ margin: 'auto' }} height={21} width={21} src={svgImages.redDeleteIcon} />
                            </StyledTableCell> */}
                        </StyledTableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default UserTable;
