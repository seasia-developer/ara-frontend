import { ReactNode, Component } from "react";
import { Box, Button, Container, Typography } from "@mui/material";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isOnline: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      isOnline: navigator.onLine,
    };
  }

  static getDerivedStateFromError(_: Error): Partial<ErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidMount() {
    window.addEventListener("online", this.handleOnline);
    window.addEventListener("offline", this.handleOffline);
  }

  componentWillUnmount() {
    window.removeEventListener("online", this.handleOnline);
    window.removeEventListener("offline", this.handleOffline);
  }

  handleOnline = () => this.setState({ isOnline: true });
  handleOffline = () => this.setState({ isOnline: false });

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    const { hasError, isOnline } = this.state;

    if (!isOnline) {
      return (
        <Box
          sx={{
            minHeight: "100vh",
            bgcolor: "background.default",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Container maxWidth="sm" sx={{ textAlign: "center" }}>
            <Typography
              variant="h1"
              sx={{ fontSize: { xs: "5rem", md: "8rem" }, color: "warning.main" }}
            >
              ⚠️
            </Typography>
            <Typography variant="h4" gutterBottom>
              You are offline.
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              Please check your internet connection and try again.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={this.handleReload}
              sx={{ mt: 3 }}
            >
              Retry
            </Button>
          </Container>
        </Box>
      );
    }

    if (hasError) {
      return (
        <Box
          sx={{
            minHeight: "100vh",
            bgcolor: "background.default",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: 2,
          }}
        >
          <Box>
            <Typography variant="h5" gutterBottom color="error">
              Something went wrong.
            </Typography>
            <Typography variant="body1" gutterBottom>
              Please refresh the page to try again.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={this.handleReload}
              sx={{ mt: 3 }}
            >
              Reload
            </Button>
          </Box>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
