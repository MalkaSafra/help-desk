import { useContext, useState } from 'react';
import {
    Card, CardContent, Typography, Box, Divider, Chip, Paper, Stack, TextField, Button, CircularProgress,
    Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, IconButton, CardHeader, Avatar,
    Alert, Container
} from '@mui/material';
import {
    AccessTime as TimeIcon,
    Person as PersonIcon,
    PriorityHigh as PriorityIcon,
    Flag as StatusIcon,
    Delete as DeleteIcon,
    Comment as CommentIcon,
    Description as DescriptionIcon,
    ErrorOutline as ErrorIcon,
    Refresh as RefreshIcon,
    ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { GlobalContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import { getCommentsByTicketId } from '../services/ticketServise';
import { useTickets } from '../context/useTicket';
import { useQuery } from '@tanstack/react-query';
import { getTickets } from '../context/GetTickets';
import AssignTicket from '../components/AssignTicket';
import ChangeStatus from '../components/ChangeStatus';

export default function TicketDetails() {
    const { ticketId } = useParams<{ ticketId: string }>();
    const context = useContext(GlobalContext);
    const navigate = useNavigate();
    const [newComment, setNewComment] = useState('');
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const { addComment, isAddingComment, deleteTicket, isDeletingTicket } = useTickets();

    // שליפת הטיקט מתוך רשימת הטיקטים ב-React Query Cache
    const { data: tickets, isLoading: loadingTickets, error: ticketsError, refetch: refetchTickets } = getTickets(context?.state.user!);
    const ticket = tickets?.find(t => t.id === parseInt(ticketId || ''));

    // שליפת תגובות בצורה ריאקטיבית
    const { data: comments, isLoading: loadingComments, error: commentsError, refetch: refetchComments } = useQuery({
        queryKey: ['comments', ticketId],
        queryFn: () => getCommentsByTicketId(parseInt(ticketId!)),
        enabled: !!ticketId,
        retry: 2
    });

    const handleAddComment = async () => {
        if (!newComment.trim() || !ticketId) return;
        try {
            await addComment({ ticketId, content: newComment });
            setNewComment('');
        } catch (error) {
            console.error("Failed to add comment:", error);
        }
    };

    const handleDeleteTicket = async () => {
        if (!ticketId) return;
        try {
            await deleteTicket(parseInt(ticketId));
            setOpenDeleteDialog(false);
            navigate('/dashboard');
        } catch (error) {
            console.error("Failed to delete ticket:", error);
        }
    };

    // Loading State
    if (loadingTickets) return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                <CircularProgress size={60} thickness={4} />
                <Typography variant="h6" color="text.secondary">
                    Loading ticket details...
                </Typography>
            </Box>
        </Container>
    );

    // Error State
    if (ticketsError) return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <Paper 
                elevation={3} 
                sx={{ 
                    p: 6, 
                    textAlign: 'center',
                    borderRadius: 3,
                    bgcolor: '#fff5f5'
                }}
            >
                <ErrorIcon sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
                <Typography variant="h5" fontWeight="bold" color="error.main" gutterBottom>
                    Failed to Load Ticket
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    {ticketsError instanceof Error ? ticketsError.message : 'An unexpected error occurred'}
                </Typography>
                <Stack direction="row" spacing={2} justifyContent="center">
                    <Button 
                        variant="contained" 
                        color="error"
                        startIcon={<RefreshIcon />}
                        onClick={() => refetchTickets()}
                        size="large"
                        sx={{ fontWeight: 'bold' }}
                    >
                        Try Again
                    </Button>
                    <Button 
                        variant="outlined"
                        onClick={() => navigate('/dashboard')}
                        size="large"
                    >
                        Back to Tickets
                    </Button>
                </Stack>
            </Paper>
        </Container>
    );

    // Not Found State
    if (!ticket) return (
        <Container maxWidth="md" sx={{ py: 8 }}>
            <Paper 
                elevation={3} 
                sx={{ 
                    p: 6, 
                    textAlign: 'center',
                    borderRadius: 3,
                    bgcolor: '#f8fafc'
                }}
            >
                 <Button 
                        variant="outlined"
                        onClick={() => navigate('/dashboard')}
                        size="large"
                    >
                        Back to Tickets
                    </Button>
                <ErrorIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
                <Typography variant="h5" fontWeight="bold" color="text.primary" gutterBottom>
                    Ticket Not Found
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    The ticket you're looking for doesn't exist or has been deleted.
                </Typography>
                <Button 
                    variant="contained"
                    onClick={() => navigate('/dashboard')}
                    size="large"
                    sx={{ fontWeight: 'bold' }}
                >
                    Back to Dashboard
                </Button>
            </Paper>
        </Container>
    );

    const getPriorityColor = (priorityId: number) => {
        if (priorityId === 1) return 'success';
        if (priorityId === 2) return 'warning';
        return 'error';
    };

    const getStatusColor = (statusId: number) => {
        if (statusId === 1) return 'info';
        if (statusId === 2) return 'warning';
        if (statusId === 3) return 'success';
        return 'default';
    };

    return (
        <Box sx={{ maxWidth: 1200, mx: 'auto', mt: 4, px: 2 }}>
            {/* Back Button */}
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/dashboard')}
                sx={{
                    mb: 2,
                    color: 'text.secondary',
                    fontWeight: 'bold',
                    '&:hover': {
                        bgcolor: 'rgba(0, 0, 0, 0.04)',
                        color: 'primary.main'
                    }
                }}
            >
                Back to Dashboard
            </Button>

            <Card sx={{ boxShadow: 6, borderRadius: 3, overflow: 'visible' }}>
                {/* Header with Delete Button */}
                <CardHeader
                    avatar={
                        <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                            <DescriptionIcon />
                        </Avatar>
                    }
                    action={
                        (context?.state?.user?.role === 'admin' ) && (
                            <IconButton
                                aria-label="delete"
                                onClick={() => setOpenDeleteDialog(true)}
                                sx={{
                                    color: 'error.main',
                                    '&:hover': {
                                        bgcolor: 'error.light',
                                        color: 'white'
                                    }
                                }}
                            >
                                <DeleteIcon />
                            </IconButton>
                        )
                    }
                    title={
                        <Typography variant="h4" fontWeight="bold" color="primary">
                            {ticket.subject}
                        </Typography>
                    }
                    subheader={
                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1 }}>
                            <Chip 
                                icon={<TimeIcon />} 
                                label={`Created: ${new Date(ticket.created_at || Date.now()).toLocaleDateString()}`} 
                                variant="outlined" 
                                size="small"
                                sx={{ fontWeight: 'medium' }}
                            />
                            <Chip 
                                icon={<PriorityIcon />} 
                                label={`Priority: ${ticket.priority_name || 'N/A'}`} 
                                color={getPriorityColor(ticket.priority_id || 1)} 
                                size="small"
                                sx={{ fontWeight: 'medium' }}
                            />
                            <Chip 
                                icon={<StatusIcon />} 
                                label={`Status: ${ticket.status_name || 'N/A'}`} 
                                color={getStatusColor(ticket.status_id || 1)} 
                                size="small"
                                sx={{ fontWeight: 'medium' }}
                            />
                            {ticket.assigned_to && (
                                <Chip 
                                    icon={<PersonIcon />} 
                                    label={`Assigned to: Agent #${ticket.assigned_to}`} 
                                    variant="outlined"
                                    color="primary"
                                    size="small"
                                    sx={{ fontWeight: 'medium' }}
                                />
                            )}
                        </Stack>
                    }
                    sx={{ pb: 1 }}
                />

                <CardContent sx={{ pt: 0 }}>

                    {/* Description Section */}
                    <Paper 
                        elevation={2} 
                        sx={{ 
                            p: 3, 
                            bgcolor: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                            borderRadius: 2,
                            mb: 4,
                            border: '1px solid',
                            borderColor: 'divider'
                        }}
                    >
                        <Typography 
                            variant="h6" 
                            gutterBottom 
                            sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 1,
                                fontWeight: 'bold',
                                color: 'primary.main'
                            }}
                        >
                            <DescriptionIcon /> Description
                        </Typography>
                        <Typography 
                            variant="body1" 
                            sx={{ 
                                color: 'text.primary',
                                lineHeight: 1.7,
                                whiteSpace: 'pre-wrap'
                            }}
                        >
                            {ticket.description}
                        </Typography>
                    </Paper>

                    <Divider sx={{ my: 4 }} />

                    {/* Comments Section */}
                    <Box sx={{ mb: 4 }}>
                        <Typography 
                            variant="h6" 
                            fontWeight="bold" 
                            gutterBottom
                            sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 1,
                                color: 'primary.main'
                            }}
                        >
                            <CommentIcon /> Comments ({comments?.length || 0})
                        </Typography>
                        
                        {commentsError ? (
                            <Alert 
                                severity="error" 
                                action={
                                    <Button 
                                        color="inherit" 
                                        size="small" 
                                        onClick={() => refetchComments()}
                                        startIcon={<RefreshIcon />}
                                    >
                                        Retry
                                    </Button>
                                }
                                sx={{ mb: 2 }}
                            >
                                Failed to load comments. Please try again.
                            </Alert>
                        ) : loadingComments ? (
                            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                                <CircularProgress size={32} />
                                <Typography sx={{ ml: 2 }} color="text.secondary">
                                    Loading comments...
                                </Typography>
                            </Box>
                        ) : comments && comments.length > 0 ? (
                            <Stack spacing={2}>
                                {comments?.map((comment: any, index: number) => (
                                    <Paper 
                                        key={comment.id} 
                                        elevation={2}
                                        sx={{ 
                                            p: 3, 
                                            bgcolor: index % 2 === 0 ? '#f1f8e9' : '#e3f2fd',
                                            borderLeft: '4px solid',
                                            borderLeftColor: index % 2 === 0 ? 'success.main' : 'info.main',
                                            transition: 'transform 0.2s',
                                            '&:hover': {
                                                transform: 'translateX(4px)',
                                                boxShadow: 4
                                            }
                                        }}
                                    >
                                        <Typography variant="body1" sx={{ mb: 1, fontWeight: 'medium' }}>
                                            {comment.content}
                                        </Typography>
                                        <Typography 
                                            variant="caption" 
                                            color="text.secondary" 
                                            sx={{ 
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 0.5,
                                                fontWeight: 'medium'
                                            }}
                                        >
                                            <TimeIcon fontSize="small" />
                                            {new Date(comment.created_at || Date.now()).toLocaleString()}
                                        </Typography>
                                    </Paper>
                                ))}
                            </Stack>
                        ) : (
                            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#f5f5f5' }}>
                                <Typography color="text.secondary">
                                    No comments yet. Be the first to comment!
                                </Typography>
                            </Paper>
                        )}
                    </Box>

                    <Divider sx={{ my: 4 }} />

                    {/* Add Comment Section */}
                    <Paper elevation={3} sx={{ p: 3, bgcolor: '#fafafa', borderRadius: 2 }}>
                        <Typography 
                            variant="h6" 
                            fontWeight="bold" 
                            gutterBottom
                            sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 1,
                                color: 'primary.main'
                            }}
                        >
                            <CommentIcon /> Add a Comment
                        </Typography>
                        <Stack spacing={2}>
                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                placeholder="Write your comment here..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                disabled={isAddingComment}
                                variant="outlined"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: 'white',
                                        '&:hover': {
                                            boxShadow: 1
                                        }
                                    }
                                }}
                            />
                            <Button
                                variant="contained"
                                color="success"
                                size="large"
                                onClick={handleAddComment}
                                disabled={isAddingComment || !newComment.trim()}
                                sx={{ 
                                    fontWeight: 'bold',
                                    py: 1.5,
                                    boxShadow: 3,
                                    '&:hover': {
                                        boxShadow: 6
                                    }
                                }}
                            >
                                {isAddingComment ? "POSTING..." : "POST COMMENT"}
                            </Button>

                            {/* Admin Controls */}
                            {context?.state?.user?.role === 'admin' && (
                                <Paper 
                                    elevation={2} 
                                    sx={{ 
                                        mt: 3, 
                                        p: 3, 
                                        border: '2px solid',
                                        borderColor: 'primary.light',
                                        borderRadius: 2,
                                        bgcolor: 'background.paper'
                                    }}
                                >
                                    <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mb: 2 }}>
                                        Admin Controls
                                    </Typography>
                                    <AssignTicket ticketId={ticket.id} />
                                </Paper>
                            )}
                            
                            {/* Agent/Admin Status Control */}
                            {context?.state?.user?.role !== 'customer' && (
                                <Paper 
                                    elevation={2} 
                                    sx={{ 
                                        mt: 2, 
                                        p: 3, 
                                        border: '2px solid',
                                        borderColor: 'info.light',
                                        borderRadius: 2,
                                        bgcolor: 'background.paper'
                                    }}
                                >
                                    <Typography variant="subtitle1" fontWeight="bold" color="info.main" sx={{ mb: 2 }}>
                                        Change Status
                                    </Typography>
                                    <ChangeStatus ticketId={ticket.id} />
                                </Paper>
                            )}
                        </Stack>
                    </Paper>
                </CardContent>
            </Card>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={openDeleteDialog}
                onClose={() => setOpenDeleteDialog(false)}
                aria-labelledby="delete-dialog-title"
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        minWidth: 400
                    }
                }}
            >
                <DialogTitle 
                    id="delete-dialog-title"
                    sx={{ 
                        bgcolor: 'error.main', 
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                    }}
                >
                    <DeleteIcon /> Delete Ticket
                </DialogTitle>
                <DialogContent sx={{ mt: 2 }}>
                    <DialogContentText>
                        Are you sure you want to delete this ticket? This action cannot be undone.
                        All comments associated with this ticket will also be deleted.
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button 
                        onClick={() => setOpenDeleteDialog(false)}
                        variant="outlined"
                        disabled={isDeletingTicket}
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleDeleteTicket}
                        variant="contained"
                        color="error"
                        disabled={isDeletingTicket}
                        startIcon={isDeletingTicket ? <CircularProgress size={20} /> : <DeleteIcon />}
                        sx={{ fontWeight: 'bold' }}
                    >
                        {isDeletingTicket ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}