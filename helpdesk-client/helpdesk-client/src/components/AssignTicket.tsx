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
import type { User } from '../types';

interface AssignTicketProps {
  ticketId: number;
}

export default function AssignTicket({ ticketId }: AssignTicketProps) {
  const queryClient = useQueryClient();
  const { getAgents, assignTicket } = useTickets();
  const [selectedAgentId, setSelectedAgentId] = useState<number | string>('');

  const { data: agents, isLoading } = useQuery({
    queryKey: ['agents'],
    queryFn: getAgents,
  });

  const mutation = useMutation({
    mutationFn: (agentId: number) => assignTicket({ticketId, agentId}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      
      Swal.fire({
        icon: 'success',
        title: 'Assigned!',
        text: 'The ticket has been assigned successfully',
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

  const handleAssign = () => {
    if (selectedAgentId) {
      mutation.mutate(Number(selectedAgentId));
    }
  };

  if (isLoading) return <Typography>Loading agents...</Typography>;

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
          Assign to Agent
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl fullWidth size="small">
            <InputLabel id="agent-select-label">Select Agent</InputLabel>
            <Select
              labelId="agent-select-label"
              value={selectedAgentId}
              label="Select Agent"
              onChange={(e) => setSelectedAgentId(e.target.value)}
              sx={{ borderRadius: 2, bgcolor: 'white' }}
            >
              {agents?.map((agent: User) => (
                <MenuItem key={agent.id} value={agent.id}>
                  {agent.name} (ID: {agent.id})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            disabled={!selectedAgentId || mutation.isPending}
            onClick={handleAssign}
            startIcon={<PersonAddIcon />}
            sx={{ 
              borderRadius: 2, 
              px: 3, 
              textTransform: 'none',
              whiteSpace: 'nowrap' 
            }}
          >
            {mutation.isPending ? 'Assigning...' : 'Assign'}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}