import { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Paper,
  Stack,
  alpha
} from '@mui/material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTickets } from '../context/useTicket';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Swal from 'sweetalert2';
interface ChangeStatusProps {
  ticketId: number;
}

export default function ChangeStatus({ ticketId }: ChangeStatusProps) {
  const queryClient = useQueryClient();
const { getStatus, changeStatus } = useTickets();
const [selectedStatusId, setSelectedStatusId] = useState<number | string>('');
  const { data: statuses, isLoading } = useQuery({
    queryKey: ['statuses'],
    queryFn: getStatus,
  });
   const mutation = useMutation({
      mutationFn: (statusId: number) => changeStatus({ticketId, statusId}),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['tickets'] });
        
        Swal.fire({
          icon: 'success',
          title: 'Status Changed!',
          text: 'The ticket has been changed successfully',
          timer: 1500,
          showConfirmButton: false
        });
      },
      onError: () => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to assign the ticket'
        });
      }
    });
  const handleChangeStatus = () => {
    if (selectedStatusId) {
      mutation.mutate(Number(selectedStatusId));
    }
  };
   if (isLoading) return <Typography>Loading statuses...</Typography>;

   return (
    <Paper 
      variant="outlined" 
      sx={{ 
        p: 3, 
        borderRadius: 3, 
        bgcolor: alpha('#f4f7fe', 0.5),
        borderStyle: 'dashed'
      }}
    >
      <Stack spacing={2}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1A2027' }}>
          Change Ticket Status
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl fullWidth size="small">
            <InputLabel id="agent-select-label">Select Status</InputLabel>
            <Select
              labelId="agent-select-label"
              value={selectedStatusId}
              label="Select Status"
              onChange={(e) => setSelectedStatusId(e.target.value)}
              sx={{ borderRadius: 2, bgcolor: 'white' }}
            >
              {statuses?.map((status) => (
                <MenuItem key={status.id} value={status.id}>
                  {status.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            variant="contained"
            disabled={!selectedStatusId || mutation.isPending}
            onClick={handleChangeStatus}
            sx={{ 
              borderRadius: 2, 
              px: 3, 
              textTransform: 'none',
              whiteSpace: 'nowrap' 
            }}
          >
            {mutation.isPending ? 'Changing...' : 'Change Status'}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}