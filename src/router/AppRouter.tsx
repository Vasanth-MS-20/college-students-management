import AfterAuth from "@/auth/AfterAuth"
import PostLoginRedirect from "@/auth/PostLoginRedirect"
import { ProtectedRoute } from "@/auth/ProtectedRoute"
import RoleGuard from "@/auth/RoleGuard"
import SignIn from "@/auth/SignIn"
import SignUp from "@/auth/SignUp"
import Unauthorized from "@/auth/Unauthorized"
import UsersTable from "@/features/users/UsersTable"
import AuthLayout from "@/layouts/AuthLayout"
import DashboardLayout from "@/layouts/DashboardLayout"
import MainLayout from "@/layouts/MainLayout"
import HomePage from "@/pages/global/HomePage"
import DashboardIndex from "@/pages/protected/DashboardIndex"
import DocumentsManagement from "@/pages/protected/DocumentsManagement"
import FeesManagement from "@/pages/protected/FeesManagement"
import MarksManagement from "@/pages/protected/MarksManagement"
import Profile from "@/pages/protected/Profile"
import StudentsManagement from "@/pages/protected/StudentsManagement"
import { Route, Routes } from "react-router-dom"

const AppRouter = () => {
  return (
    <Routes>
        <Route element={ <MainLayout /> }>
            <Route path="/" element={ <HomePage /> } />
        </Route>

        <Route element={ <AuthLayout /> }>
              <Route path='sign-in' element={ <SignIn /> } />
              <Route path='sign-up' element={ <SignUp /> } />
              <Route path='after-auth' element={
                <>
                  <AfterAuth />
                  <PostLoginRedirect />
                </>
              } />
              <Route path='unauthorized' element={ <Unauthorized /> } />
        </Route>

        <Route element={ <ProtectedRoute /> }>
          <Route path='dashboard/index' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'TEACHER']}>
              <DashboardLayout>
                <DashboardIndex />
              </DashboardLayout>
            </RoleGuard>
            } />

          <Route path='dashboard/users' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'TEACHER']}>
              <DashboardLayout>
                <UsersTable />
              </DashboardLayout>
            </RoleGuard>
            } />

          <Route path='dashboard/students' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'TEACHER']}>
              <DashboardLayout>
                <StudentsManagement />
              </DashboardLayout>
            </RoleGuard>
            } />

          <Route path='dashboard/marks' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'TEACHER']}>
              <DashboardLayout>
                <MarksManagement />
              </DashboardLayout>
            </RoleGuard>
            } />

          <Route path='dashboard/fees' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'TEACHER']}>
              <DashboardLayout>
                <FeesManagement />
              </DashboardLayout>
            </RoleGuard>
            } />

          <Route path='dashboard/documents' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'TEACHER']}>
              <DashboardLayout>
                <DocumentsManagement />
              </DashboardLayout>
            </RoleGuard>
            } />

          <Route path='dashboard/profile' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'TEACHER']}>
              <DashboardLayout>
                <Profile />
              </DashboardLayout>
            </RoleGuard>
            } />
            
          


        </Route>
  </Routes>
  )
}

export default AppRouter