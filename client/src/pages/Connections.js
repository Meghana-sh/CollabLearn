import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Box,
  Tabs,
  Tab,
  Chip
} from '@mui/material';
import axios from 'axios';
import PeopleIcon from '@mui/icons-material/People';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const Connections = () => {
  const [tab, setTab] = useState(0);
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [accepted, setAccepted] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchConnections();
  }, []);

  const fetchConnections = async () => {
    setLoading(true);
    try {
      const [receivedRes, sentRes, acceptedRes] = await Promise.all([
        axios.get('/api/connections/received'),
        axios.get('/api/connections/sent'),
        axios.get('/api/connections')
      ]);
      
      setReceived(receivedRes.data);
      setSent(sentRes.data);
      setAccepted(acceptedRes.data);
    } catch (error) {
      console.error('Error fetching connections:', error);
    }
    setLoading(false);
  };

  const handleAccept = async (connectionId) => {
    try {
      await axios.put(`/api/connections/${connectionId}/accept`);
      fetchConnections();
    } catch (error) {
      alert('Error accepting connection');
    }
  };

  const handleReject = async (connectionId) => {
    try {
      await axios.put(`/api/connections/${connectionId}/reject`);
      fetchConnections();
    } catch (error) {
      alert('Error rejecting connection');
    }
  };

  const handleDelete = async (connectionId) => {
    if (window.confirm('Are you sure you want to remove this connection?')) {
      try {
        await axios.delete(`/api/connections/${connectionId}`);
        fetchConnections();
      } catch (error) {
        alert('Error deleting connection');
      }
    }
  };

  const renderConnectionCard = (connection, type) => {
    const user = type === 'received' ? connection.requester : connection.recipient;
    
    return (
      <Grid item xs={12} md={6} key={connection._id}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center" mb={2}>
              <Avatar sx={{ width: 56, height: 56, mr: 2 }}>
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h6">{user.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.major} - {user.year}
                </Typography>
              </Box>
            </Box>

            {connection.message && (
              <Typography variant="body2" sx={{ mb: 2 }}>
                "{connection.message}"
              </Typography>
            )}

            <Chip
              label={connection.status.toUpperCase()}
              size="small"
              color={
                connection.status === 'accepted' ? 'success' :
                connection.status === 'pending' ? 'warning' : 'default'
              }
            />
          </CardContent>
          <CardActions>
            {type === 'received' && connection.status === 'pending' && (
              <>
                <Button
                  size="small"
                  variant="contained"
                  color="success"
                  startIcon={<CheckCircleIcon />}
                  onClick={() => handleAccept(connection._id)}
                >
                  Accept
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  startIcon={<CancelIcon />}
                  onClick={() => handleReject(connection._id)}
                >
                  Reject
                </Button>
              </>
            )}
            {type === 'accepted' && (
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => handleDelete(connection._id)}
              >
                Remove
              </Button>
            )}
          </CardActions>
        </Card>
      </Grid>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          <PeopleIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          My Connections
        </Typography>

        <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ mt: 2 }}>
          <Tab label={`Received (${received.length})`} />
          <Tab label={`Sent (${sent.length})`} />
          <Tab label={`Connected (${accepted.length})`} />
        </Tabs>
      </Paper>

      <Grid container spacing={3}>
        {tab === 0 && received.map(conn => renderConnectionCard(conn, 'received'))}
        {tab === 1 && sent.map(conn => renderConnectionCard(conn, 'sent'))}
        {tab === 2 && accepted.map(conn => renderConnectionCard(conn, 'accepted'))}
      </Grid>

      {((tab === 0 && received.length === 0) ||
        (tab === 1 && sent.length === 0) ||
        (tab === 2 && accepted.length === 0)) && !loading && (
        <Box textAlign="center" mt={4}>
          <Typography variant="body1" color="text.secondary">
            No connections to display
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Connections;
