import CalendarPage from './scheduling/CalendarPage.jsx';
import ProjectsPage from './projects/ProjectsPage.jsx';
import ReminderPage from './scheduling/ReminderPage.jsx';
import TeamPage from './crm/team/TeamPage.jsx';
import {useAuth} from './auth/AuthContext.jsx';
import CrmPage from './crm/CrmPage.jsx';
import MediaLibrary from './media/MediaLibrary.jsx';
import CmsPage from './cms/CmsPage.jsx';
import React from 'react';import {Routes,Route,Navigate} from 'react-router-dom';import {AuthProvider} from './auth/AuthContext.jsx';import ProtectedRoute from './auth/ProtectedRoute.jsx';import AdminLayout from './layout/AdminLayout.jsx';import Login from './pages/Login.jsx';import Dashboard from './pages/Dashboard.jsx';import Records from './pages/Records.jsx';import Account from './pages/Account.jsx';import './admin.css';
function ContentGate({children}){const {admin}=useAuth();return ['superadmin','editor'].includes(admin.role)?children:<p>Permission denied.</p>}
export default function AdminApp(){return <AuthProvider><Routes><Route path="login" element={<Login/>}/><Route element={<ProtectedRoute/>}><Route element={<AdminLayout/>}><Route index element={<Dashboard/>}/><Route path="enquiries" element={<CrmPage/>}/><Route path="crm-projects" element={<ProjectsPage/>}/><Route path="crm-calendar" element={<CalendarPage/>}/><Route path="crm-reminders" element={<ReminderPage/>}/><Route path="crm-team" element={<TeamPage/>}/><Route path="subscribers" element={<Records type="subscribers"/>}/><Route path="cms/:key" element={<ContentGate><CmsPage/></ContentGate>}/><Route path="media" element={<ContentGate><MediaLibrary/></ContentGate>}/><Route path="account" element={<Account/>}/></Route></Route><Route path="*" element={<Navigate to="/admin" replace/>}/></Routes></AuthProvider>}
