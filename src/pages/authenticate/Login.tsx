import { Box, TextField, Typography, Link, Container, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { styled } from '@mui/system';
import { GoogleReCaptchaProvider } from '@google-recaptcha/react';
import backgroundImage from '../../assets/login_background.jpg';
import logoImage from '../../assets/logo/websiteLogo.png';
import { useState } from 'react';
import { authenticateService } from '../../services/authenticate/authenticateService';
import CustomButton from '../../components/atom/button/CustomButton';
import { useNavigate } from 'react-router-dom';
import FullScreenLoader from '../../components/loader/FullScreenLoader';

const RootContainer = styled(Box)(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  minHeight: '100vh',
}));

const LeftSection = styled(Box)(({ theme }) => ({
  flex: '1 1 50%',
  color: '#fff',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  [theme.breakpoints.down('md')]: {
    flex: '1 1 100%',
    textAlign: 'center',
  },
}));

const RightSection = styled(Box)(({ theme }) => ({
  flex: '1 1 50%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(4),
  [theme.breakpoints.down('md')]: {
    flex: '1 1 100%',
  },
}));

const ARAApprovalLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const { loginApi, authLoading } = authenticateService();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const sanitizedValue = value.replace(/\s/g, '');
    setFormData((prev) => ({ ...prev, [name]: sanitizedValue }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLogin();
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = () => {
    let hasError = false;
    const newErrors = {
      email: '',
      password: '',
    };

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
      hasError = true;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      hasError = true;
    }

    if (!formData?.password?.trim()) {
      newErrors.password = 'Password is required';
      hasError = true;
    } else if (
      formData?.password?.length < 8 ||
      formData?.password?.length > 16
    ) {
      newErrors.password = 'Password must be 8-16 characters long';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    loginApi({
      email: formData?.email,
      password: formData?.password,
    })
      .then((res) => {
        if (res?.status === 200) {
          navigate('/');
        }
      })
      .catch((error) => {
        const message = error?.response?.data?.message || 'Login failed';

        // Field-specific error mapping
        if (message.toLowerCase().includes('password')) {
          setErrors((prev) => ({ ...prev, password: message }));
        } else if (message.toLowerCase().includes('user')) {
          setErrors((prev) => ({ ...prev, email: message }));
        } else {
          // Generic fallback
          setErrors((prev) => ({
            ...prev,
            email: message,
            password: message,
          }));
        }
      });
  };

  return (
    <RootContainer
      sx={{
        width: '100%',
        display: 'flex',
        overFlow: 'hidden',
        height: '100vh',
      }}
    >
      {authLoading && <FullScreenLoader />}
      <LeftSection
        sx={{
          position: 'relative',
          overflow: 'hidden',
          height: '100vh',
        }}
      >
        {/* Background Image */}
        <Box
          sx={{
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            position: 'relative',
            zIndex: 1,
          }}
        ></Box>

        {/* Overlay */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: `#3F41D1CC`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.8,
            zIndex: 1,
          }}
        >
          {/* Header with Logo */}
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              padding: { xs: '20px', sm: '30px 60px' },
              zIndex: 2,
              position: 'relative',
            }}
          >
            <img
              src={logoImage}
              alt="ARA Logo"
              loading="lazy"
              style={{
                height: 50,
                objectFit: 'contain',
              }}
              draggable={false}
            />
            <Box ml={2}>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                Admissions Regulating Authority
              </Typography>
              <Typography variant="body2" sx={{ color: 'white' }}>
                Government of Maharashtra
              </Typography>
            </Box>
          </Box>

          {/* Text Block aligned with logo */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 2,
              height: 'calc(100% - 120px)', // Adjust to prevent overlap with header
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              px: { xs: '20px', sm: '60px' },
              textAlign: 'left',
            }}
          >
            <Typography
              sx={{ color: 'white', mb: 1, fontSize: '30px', fontWeight: 400 }}
            >
              Welcome To
            </Typography>
            <Typography
              variant="h4"
              sx={{ color: 'white', fontWeight: 'bold', fontSize: '48px' }}
            >
              ARA Approval Process
            </Typography>
            <Typography
              variant="h4"
              sx={{ color: 'white', fontWeight: 'bold', fontSize: '48px' }}
            >
              For A.Y. 2025-26
            </Typography>
          </Box>
        </Box>
      </LeftSection>

      <RightSection>
        <Container maxWidth="xs">
          <Typography
            sx={{ fontSize: '34px', fontWeight: '600', color: '#212121' }}
            fontWeight="bold"
            gutterBottom
          >
            Login
          </Typography>
          <Typography
            sx={{ fontSize: '14px', fontWeight: '500', color: '#666666' }}
            gutterBottom
          >
            Fill the below details to login
          </Typography>
          <Box component="form" noValidate onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="normal"
              placeholder="Email"
              size="small"
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
            />

            <TextField
              fullWidth
              margin="normal"
              placeholder="Password"
              size="small"
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {/* </Box> */}
            <Box mt={2} mb={2}>
              <GoogleReCaptchaProvider
                type="v3"
                siteKey="Your recaptcha sitekey"
              />
            </Box>
            <CustomButton
              name="Login"
              variant="contained"
              sx={{
                backgroundColor: '#3F41D1',
                color: '#fff',
                borderRadius: 20,
                fontSize: '16px',
                fontWeight: '500',
                textTransform: 'none',
                width: '100%',
              }}
              type="submit"
            />
            <Typography
              sx={{ fontSize: '14px', fontWeight: '400', color: '#606060' }}
              display="block"
              align="center"
              mt={2}
            >
              by logging in you agree to our{' '}
              <Link
                sx={{ color: '#3F41D1' }}
                href="#"
                underline="hover"
                color="#5e00c2"
              >
                Privacy Policy
              </Link>
            </Typography>
          </Box>
        </Container>
      </RightSection>
    </RootContainer>
  );
};

export default ARAApprovalLogin;
