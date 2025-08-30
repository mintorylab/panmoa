-- 사용자 인증 관련 트리거 및 함수
-- Supabase Auth와 커스텀 users 테이블 연동

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, name, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    NOW(),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update user last login
CREATE OR REPLACE FUNCTION public.handle_user_login()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.last_sign_in_at IS DISTINCT FROM NEW.last_sign_in_at THEN
    UPDATE public.users
    SET last_login_at = NEW.last_sign_in_at
    WHERE id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for user login tracking
CREATE TRIGGER on_auth_user_login
  AFTER UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_user_login();

-- Function to handle user deletion
CREATE OR REPLACE FUNCTION public.handle_user_delete()
RETURNS TRIGGER AS $$
BEGIN
  DELETE FROM public.users WHERE id = OLD.id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for user deletion
CREATE TRIGGER on_auth_user_deleted
  AFTER DELETE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_user_delete();

-- Function to get current user's role
CREATE OR REPLACE FUNCTION public.get_user_role(user_id UUID)
RETURNS user_type AS $$
BEGIN
  RETURN (
    SELECT user_type 
    FROM public.users 
    WHERE id = user_id
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user is lawyer or admin
CREATE OR REPLACE FUNCTION public.is_lawyer_or_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM public.users 
    WHERE id = user_id AND user_type IN ('LAWYER', 'ADMIN')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update like counts
CREATE OR REPLACE FUNCTION public.update_like_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.review_id IS NOT NULL THEN
      UPDATE reviews SET like_count = like_count + 1 WHERE id = NEW.review_id;
    ELSIF NEW.case_id IS NOT NULL THEN
      UPDATE cases SET like_count = like_count + 1 WHERE id = NEW.case_id;
    END IF;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.review_id IS NOT NULL THEN
      UPDATE reviews SET like_count = like_count - 1 WHERE id = OLD.review_id;
    ELSIF OLD.case_id IS NOT NULL THEN
      UPDATE cases SET like_count = like_count - 1 WHERE id = OLD.case_id;
    END IF;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for like count updates
CREATE TRIGGER update_like_count_trigger
  AFTER INSERT OR DELETE ON likes
  FOR EACH ROW EXECUTE FUNCTION public.update_like_count();

-- Function to update view counts
CREATE OR REPLACE FUNCTION public.increment_view_count(content_type TEXT, content_id UUID)
RETURNS VOID AS $$
BEGIN
  IF content_type = 'case' THEN
    UPDATE cases SET view_count = view_count + 1 WHERE id = content_id;
  ELSIF content_type = 'review' THEN
    UPDATE reviews SET view_count = view_count + 1 WHERE id = content_id;
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

