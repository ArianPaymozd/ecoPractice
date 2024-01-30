import * as Updates from 'expo-updates';

let Config = {};

if (Updates.channel === 'production') {
  Config.EXPO_PUBLIC_ECOSCAN_SERVER = "https:ecoanalytics.com/ecoscan",
  Config.EXPO_PUBLIC_ECOSNAP_SERVER = "https:ecoanalytics.com/ecosnap",
  Config.EXPO_PUBLIC_ECODOCS_SERVER = "https:ecoanalytics.com/ecodocs",
  Config.EXPO_PUBLIC_ECOSPHERE_SERVER = "https:ecoanalytics.com",
  Config.EXPO_PUBLIC_STRIPE_KEY = "pk_test_51OAGUgJ9bfDVQdY8MpQNxtSFZnDGwwWD714ArMb40UoOicr67x2bcoEafRs8722DX7WPbjwXnePmbkgjpCgwi5an00wyUlpSBd",
  Config.EXPO_PUBLIC_ECOSNAP_BUCKET = "ecosnaplive-1",
  Config.EXPO_PUBLIC_ECOSCAN_BUCKET = "ecoscanlive-1",
  Config.EXPO_PUBLIC_ECOSPHERE_BUCKET = "ecospheretest",
  Config.EXPO_PUBLIC_ECOSNAP_REGION = "us-west-1",
  Config.EXPO_PUBLIC_ECOSCAN_REGION = "us-west-1",
  Config.EXPO_PUBLIC_ECOSPHERE_REGION = "us-west-1",
  Config.ACCESS_KEY_ID = "AKIA56ATDE6LJF4WJYON",
  Config.SECRET_ACCESS_KEY = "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"
} else {
  Config.ECOSCAN_SERVER = "https:ecoanalytics.org/ecoscan",
  Config.ECOSNAP_SERVER = "https:ecoanalytics.org/ecosnap",
  Config.ECODOCS_SERVER = "https:ecoanalytics.org/ecodocs",
  Config.ECOSPHERE_SERVER = "https:ecoanalytics.org",
  Config.STAGE = "development",
  Config.STRIPE_KEY = "pk_test_51OAGUgJ9bfDVQdY8MpQNxtSFZnDGwwWD714ArMb40UoOicr67x2bcoEafRs8722DX7WPbjwXnePmbkgjpCgwi5an00wyUlpSBd",
  Config.ECOSNAP_BUCKET = "photostationapp",
  Config.ECOSCAN_BUCKET = "ecoscantests",
  Config.ECOSPHERE_BUCKET = "ecospheretest",
  Config.ECOSNAP_REGION = "us-west-1",
  Config.ECOSCAN_REGION = "us-east-1",
  Config.ECOSPHERE_REGION = "us-west-1",
  Config.ACCESS_KEY_ID = "AKIAR7SMBABK7YSCLHUX",
  Config.SECRET_ACCESS_KEY = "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"
}

export default Config;