
const DEMO_MOBILE = '9999999999';
const DEMO_OTP = '123456';

const SESSION_KEY = 'karyachakra_demo_session';

export const demoCredentials = {
  mobile: DEMO_MOBILE,
  otp: DEMO_OTP,
};

export function requestOtp(mobile) {
  if (mobile !== DEMO_MOBILE) {
    return {
      success: false,
      message: 'Please use the demo mobile number.',
    };
  }

  return {
    success: true,
    message: 'Demo OTP is 123456.',
  };
}

export function verifyOtp(mobile, otp) {
  if (mobile !== DEMO_MOBILE || otp !== DEMO_OTP) {
    return {
      success: false,
      message: 'Invalid demo mobile number or OTP.',
    };
  }

  const user = {
    id: 1,
    name: 'Employee',
    mobile: DEMO_MOBILE,
    role: 'Team Member',
  };

  return {
    success: true,
    user,
  };
}

export function saveSession(user) {
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify(user)
  );
}

export function getSession() {
  try {
    const session = localStorage.getItem(SESSION_KEY);

    if (!session) {
      return null;
    }

    const user = JSON.parse(session);

    if (
      user?.id !== 1 ||
      user?.mobile !== DEMO_MOBILE
    ) {
      return null;
    }

    return user;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
