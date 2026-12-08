'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  BookOpen,
  Home,
  ShoppingBag,
  Menu,
  X,
  Headphones,
  ShoppingCart,
  ArrowRight,
  Settings,
  LogOut,
  MessageSquare,
  Calendar,
  Gift,
  Sparkles,
  Radio,
  Users,
  ChevronDown,
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { usePortal, getCartItemInfo } from '../PortalContext';
import { Button } from '@/components/ui/button';

// Redes de la comunidad The New Technological Republic (botón "Comunidad" de la barra lateral).
const COMMUNITY_SOCIALS = [
  { label: 'WhatsApp', imgSrc: '/assets/w.jpg', href: 'https://chat.whatsapp.com/CAeBvhShHLC7VyBy8yZzVk' },
  { label: 'Instagram', imgSrc: '/assets/i.jpg', href: 'https://www.instagram.com/itspormi' },
  { label: 'Facebook', imgSrc: '/assets/f.jpg', href: 'https://www.facebook.com/itspormi' },
  { label: 'TikTok', imgSrc: '/assets/t.jpg', href: 'https://www.tiktok.com/@itspormi' },
  { label: 'YouTube', imgSrc: '/assets/y.jpg', href: 'https://www.youtube.com/@itspormi' },
  { label: 'X', imgSrc: '/assets/x.jpg', href: 'https://x.com/itspormi' },
];

interface PortalSidebarProps {
  activeTopSection?: string;
  activeSection: string;
  isSidebarCollapsed: boolean;
  onToggleSidebar?: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function PortalSidebar({
  activeSection,
  isSidebarCollapsed,
  onToggleSidebar,
  isMobileOpen,
  onCloseMobile,
}: PortalSidebarProps) {
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);
  const {
    user,
    cart,
    isCartOpen,
    setIsCartOpen,
    isDropdownOpen,
    setIsDropdownOpen,
    setIsProfileModalOpen,
    handleSignOut,
    removeFromCart,
    addToCart,
    decreaseQuantity,
    getCartItemQuantity,
    getUniqueCartItems,
    getCartTotal,
    handleCheckout,
    checkoutMethod,
  } = usePortal();

  const [imageError, setImageError] = useState(false);

  // Reset image error state whenever user photo changes
  useEffect(() => {
    setImageError(false);
  }, [user?.photoURL]);

  const userInitials = user?.displayName
    ? user.displayName.split(' ').filter(Boolean).map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email
    ? user.email.slice(0, 2).toUpperCase()
    : 'UD';

  // Sanitize Google / third-party avatar URLs (e.g., ensure higher resolution or default query params)
  const avatarUrl = React.useMemo(() => {
    if (!user?.photoURL) return null;
    let url = user.photoURL;
    // If it's a google user content image, ensure a standard size without restrictive params
    if (url.includes('googleusercontent.com') && !url.includes('=s')) {
      url = `${url}=s120-c`;
    }
    return url;
  }, [user?.photoURL]);

  const checkoutTotal = getCartTotal(checkoutMethod);

  const linkClass = (isActive: boolean) =>
    `px-4 py-2.5 md:py-3 text-[10px] md:text-xs tracking-widest md:tracking-wider uppercase rounded-full md:rounded-xl shrink-0 transition-all duration-300 flex items-center gap-3 ${
      isSidebarCollapsed ? 'justify-center' : 'justify-start text-left'
    } ${
      isActive
        ? 'text-white bg-slate-900 font-bold shadow-md'
        : 'text-slate-600 hover:text-black hover:bg-slate-100 border border-transparent font-medium'
    }`;

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
            onClick={onCloseMobile}
          />
        )}
      </AnimatePresence>

      <aside
        className={`shrink-0 fixed z-40 flex flex-col justify-between bg-white border border-slate-200 rounded-3xl p-3 md:p-4 shadow-[0_10px_35px_rgba(0,0,0,0.06)] text-black overflow-y-auto no-scrollbar transition-all duration-300
          top-[12px] bottom-[12px] left-[12px] w-[calc(100vw-24px)] max-w-[320px] lg:top-[18px] lg:bottom-auto lg:left-[18px] lg:h-[calc(100vh-36px)]
          ${isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-[calc(100%+24px)] lg:translate-x-0'}
          ${isSidebarCollapsed ? 'lg:w-20' : 'lg:w-80'}
        `}
      >
        <div className="flex flex-col gap-2">
          {/* Mobile Header with close button */}
          <div className="flex lg:hidden items-center justify-between mb-3 pb-3 border-b border-slate-100 px-2">
            <Link href="/" className="flex items-center gap-2 cursor-pointer" onClick={onCloseMobile}>
              <div className="w-7 h-7 relative shrink-0 overflow-hidden rounded-full bg-black/5">
                <img src="/icons/logo-por-mi-america.webp" alt="The New Technological Republic" className="w-full h-full object-cover object-center" />
              </div>
              <span className="text-sm font-bold tracking-tight text-black leading-tight">The New Technological Republic</span>
            </Link>
            <button
              onClick={onCloseMobile}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-black border border-slate-200 transition-colors"
              aria-label="Cerrar menú"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop/Tablet Header with The New Technological Republic Logo & Hamburger Toggle */}
          {isSidebarCollapsed ? (
            <div className="hidden lg:flex flex-col items-center gap-3 mb-4 pb-3 border-b border-slate-100 px-1">
              <button
                onClick={onToggleSidebar}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-black border border-slate-200 transition-all duration-200 cursor-pointer flex items-center justify-center shadow-sm"
                title="Expandir menú"
              >
                <Menu className="w-4 h-4 shrink-0 text-black" />
              </button>
              <Link href="/" title="The New Technological Republic" className="w-7 h-7 relative cursor-pointer group overflow-hidden rounded-full bg-black/5">
                <img
                  src="/icons/logo-por-mi-america.webp"
                  alt="The New Technological Republic"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform"
                />
              </Link>
            </div>
          ) : (
            <div className="hidden lg:flex items-center justify-between mb-4 pb-3 border-b border-slate-100 px-2">
              <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                <div className="w-7 h-7 relative shrink-0 overflow-hidden rounded-full bg-black/5">
                  <img
                    src="/icons/logo-por-mi-america.webp"
                    alt="The New Technological Republic"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform"
                  />
                </div>
                <span className="text-sm font-bold tracking-tight text-black leading-tight">The New Technological Republic</span>
              </Link>
              <button
                onClick={onToggleSidebar}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-black border border-slate-200 transition-all duration-200 cursor-pointer flex items-center justify-center shadow-sm shrink-0"
                title="Colapsar menú"
              >
                <Menu className="w-4 h-4 shrink-0 text-black" />
              </button>
            </div>
          )}

        <Link
          href="/portal/bienvenido"
          title={isSidebarCollapsed ? 'Bienvenido' : undefined}
          className={linkClass(activeSection === 'bienvenido')}
        >
          <Sparkles className={`w-4 h-4 shrink-0 ${activeSection === 'bienvenido' ? 'text-white' : 'text-blue-600'}`} />
          {!isSidebarCollapsed && <span>Bienvenido</span>}
        </Link>

        <Link
          href="/portal/proceso"
          title={isSidebarCollapsed ? 'Mi proceso' : undefined}
          className={linkClass(activeSection === 'proceso')}
        >
          <GraduationCap className={`w-4 h-4 shrink-0 ${activeSection === 'proceso' ? 'text-white' : 'text-black'}`} />
          {!isSidebarCollapsed && <span>Mi proceso</span>}
        </Link>

        <Link
          href="/portal/tienda"
          title={isSidebarCollapsed ? 'Tienda' : undefined}
          className={linkClass(
            activeSection === 'tienda' ||
              activeSection === 'planes' ||
              activeSection === 'visa-estudiante' ||
              activeSection === 'visa-turista'
          )}
        >
          <ShoppingBag className={`w-4 h-4 shrink-0 ${activeSection === 'tienda' || activeSection === 'planes' || activeSection === 'visa-estudiante' || activeSection === 'visa-turista' ? 'text-white' : 'text-black'}`} />
          {!isSidebarCollapsed && <span>Tienda</span>}
        </Link>

        <Link
          href="/portal/streaming"
          title={isSidebarCollapsed ? 'Adaptación streaming' : undefined}
          className={linkClass(activeSection === 'streaming')}
        >
          <Radio className={`w-4 h-4 shrink-0 ${activeSection === 'streaming' ? 'text-white' : 'text-black'}`} />
          {!isSidebarCollapsed && <span>Adaptación streaming</span>}
        </Link>

        <Link
          href="/portal/referidos"
          title={isSidebarCollapsed ? 'Referidos' : undefined}
          className={linkClass(activeSection === 'referidos')}
        >
          <Gift className={`w-4 h-4 shrink-0 ${activeSection === 'referidos' ? 'text-white' : 'text-black'}`} />
          {!isSidebarCollapsed && <span>Referidos</span>}
        </Link>

        <a
          href="https://wa.me/13858653535?text=Hola%2C%20necesito%20soporte%20con%20mi%20portal%20Por%20m%C3%AD"
          target="_blank"
          rel="noopener noreferrer"
          title={isSidebarCollapsed ? 'Soporte por WhatsApp' : undefined}
          className={linkClass(false)}
        >
          <MessageSquare className="w-4 h-4 shrink-0 text-black group-hover:text-blue-600 transition-colors" />
          {!isSidebarCollapsed && <span>Soporte por WhatsApp</span>}
        </a>

        <a
          href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ321D-GJiTUMLFdOCK2aQ8dcpy46biUUL2fx_KKD-jFpgq9_SdZY0-Dwd2pNqGMHWPRTfnIyGYu"
          target="_blank"
          rel="noopener noreferrer"
          title={isSidebarCollapsed ? 'Agendar Videollamada' : undefined}
          className={linkClass(false)}
        >
          <Calendar className="w-4 h-4 shrink-0 text-black group-hover:text-blue-600 transition-colors" />
          {!isSidebarCollapsed && <span>Agendar Videollamada</span>}
        </a>

        {/* Comunidad: al hacer clic se despliegan las redes sociales */}
        <button
          type="button"
          onClick={() => {
            if (isSidebarCollapsed && onToggleSidebar) {
              onToggleSidebar();
              setIsCommunityOpen(true);
            } else {
              setIsCommunityOpen((open) => !open);
            }
          }}
          title={isSidebarCollapsed ? 'Comunidad' : undefined}
          aria-expanded={isCommunityOpen}
          className={`${linkClass(false)} w-full text-left`}
        >
          <Users className="w-4 h-4 shrink-0 text-black group-hover:text-blue-600 transition-colors" />
          {!isSidebarCollapsed && (
            <>
              <span className="flex-1">Comunidad</span>
              <ChevronDown className={`w-3.5 h-3.5 shrink-0 text-slate-500 transition-transform ${isCommunityOpen ? 'rotate-180' : ''}`} />
            </>
          )}
        </button>
        {isCommunityOpen && !isSidebarCollapsed && (
          <div className="grid grid-cols-3 gap-2 px-2 pb-2">
            {COMMUNITY_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={social.label}
                className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <img src={social.imgSrc} alt={social.label} className="w-8 h-8 rounded-lg object-cover" />
                <span className="text-[10px] text-slate-500">{social.label}</span>
              </a>
            ))}
          </div>
        )}

        <a
          href="https://www.newtechnologicalrepublic.com"
          target="_blank"
          rel="noopener noreferrer"
          title={isSidebarCollapsed ? 'Sitio web' : undefined}
          className={linkClass(false)}
        >
          <Home className="w-4 h-4 shrink-0 text-black" />
          {!isSidebarCollapsed && <span>Sitio web</span>}
        </a>
      </div>

      {/* Bottom Footer Section: Cart & User Account */}
      <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col gap-2 relative">
        {/* Shopping Cart Button & Inline Panel */}
        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              if (isSidebarCollapsed) {
                if (cart.length > 0) {
                  handleCheckout();
                } else if (onToggleSidebar) {
                  onToggleSidebar();
                }
              } else {
                setIsCartOpen(!isCartOpen);
              }
            }}
            className={`w-full py-2.5 px-3 rounded-xl border border-slate-200 hover:border-slate-400 bg-slate-50 hover:bg-slate-100 transition-all duration-200 flex items-center gap-3 cursor-pointer text-black ${
              isSidebarCollapsed ? 'justify-center' : 'justify-between'
            } ${isCartOpen && !isSidebarCollapsed ? 'border-slate-900 ring-1 ring-slate-900/10' : ''}`}
            title="Carrito de Compras"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <ShoppingCart className="w-4 h-4 text-black" />
                {cart.length > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-slate-900 text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-xs">
                    {cart.length}
                  </span>
                )}
              </div>
              {!isSidebarCollapsed && (
                <span className="text-xs font-semibold tracking-wider uppercase text-slate-800">
                  Carrito
                </span>
              )}
            </div>

            {!isSidebarCollapsed && (
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <span className="bg-slate-900 text-white border border-slate-900 px-2 py-0.5 rounded-full text-[9px] font-bold">
                    {cart.length}
                  </span>
                )}
                <span className="text-[10px] text-slate-400">
                  {isCartOpen ? '▲' : '▼'}
                </span>
              </div>
            )}
          </button>

          {/* Inline Cart Drawer within Sidebar Flow */}
          <AnimatePresence>
            {isCartOpen && !isSidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-3 shadow-inner text-black"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                    Tu Carrito ({cart.length})
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-slate-400 hover:text-slate-700 text-xs px-1.5 py-0.5 rounded-md hover:bg-slate-200/60 transition-colors cursor-pointer"
                    title="Cerrar carrito"
                  >
                    ✕
                  </button>
                </div>

                {cart.length === 0 ? (
                  <p className="text-xs text-slate-500 py-3 text-center">Tu carrito está vacío</p>
                ) : (
                  <div className="space-y-2 max-h-52 overflow-y-auto pr-0.5 no-scrollbar">
                    {getUniqueCartItems().map((itemId) => {
                      const item = getCartItemInfo(itemId);
                      if (!item) return null;
                      const qty = getCartItemQuantity(itemId);
                      return (
                        <div
                          key={itemId}
                          className="p-2.5 rounded-xl bg-white border border-slate-200 space-y-1.5 shadow-2xs"
                        >
                          <div className="flex justify-between items-start gap-1.5">
                            <p className="text-[11px] font-bold text-slate-900 leading-tight line-clamp-1">
                              {item.name}
                            </p>
                            <button
                              onClick={() => removeFromCart(itemId)}
                              className="text-[9px] text-slate-400 hover:text-red-500 uppercase tracking-wider font-bold shrink-0 transition-colors cursor-pointer"
                              title="Quitar"
                            >
                              Quitar
                            </button>
                          </div>

                          <div className="flex justify-between items-center pt-1 border-t border-slate-100">
                            <span className="text-[11px] font-bold text-slate-900">
                              ${(item.price * qty).toFixed(2)} USD
                            </span>

                            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 rounded-lg px-1.5 py-0.5">
                              <button
                                onClick={() => decreaseQuantity(itemId)}
                                className="text-slate-600 hover:text-black font-bold text-xs px-1 cursor-pointer"
                                title="Restar"
                              >
                                -
                              </button>
                              <span className="text-[10px] font-bold text-slate-900 min-w-[14px] text-center">
                                {qty}
                              </span>
                              <button
                                onClick={() => addToCart(itemId)}
                                className="text-slate-600 hover:text-black font-bold text-xs px-1 cursor-pointer"
                                title="Sumar"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {cart.length > 0 && (
                  <div className="pt-2.5 border-t border-slate-200 space-y-2.5">
                    <div className="flex justify-between items-center px-0.5">
                      <span className="text-[11px] text-slate-600 uppercase tracking-wider font-semibold">Total</span>
                      <span className="text-xs font-bold text-black">
                        ${checkoutTotal.toFixed(2)} USD
                      </span>
                    </div>
                    <Button
                      onClick={handleCheckout}
                      className="w-full h-9 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 text-[11px] font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
                    >
                      <span>Realizar Pago</span>
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Account Profile Button */}
        {user && (
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`w-full p-2 rounded-xl border border-slate-200 hover:border-slate-400 bg-slate-50 hover:bg-slate-100 transition-all duration-200 flex items-center gap-3 cursor-pointer text-black ${
                isSidebarCollapsed ? 'justify-center' : 'justify-start'
              }`}
              title={user.displayName || user.email || 'Mi Cuenta'}
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-300 shrink-0 relative flex items-center justify-center bg-gradient-to-tr from-slate-900 to-slate-700 shadow-sm text-white font-bold select-none">
                {avatarUrl && !imageError ? (
                  <img
                    src={avatarUrl}
                    alt={user.displayName || 'Usuario'}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                    {userInitials}
                  </span>
                )}
              </div>

              {!isSidebarCollapsed && (
                <div className="min-w-0 text-left flex-1">
                  <p className="text-xs font-bold text-black truncate leading-tight">
                    {user.displayName || 'Usuario The New Technological Republic'}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate leading-tight mt-0.5 font-medium">
                    {user.email}
                  </p>
                </div>
              )}
            </button>

            {/* Profile Dropdown */}
            <AnimatePresence>
              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40 pointer-events-auto" onClick={() => setIsDropdownOpen(false)} />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className={`absolute z-50 w-64 rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 space-y-3 text-black ${
                      isSidebarCollapsed ? 'left-full bottom-0 ml-3' : 'left-0 bottom-full mb-3'
                    }`}
                  >
                    <div className="px-1 py-1">
                      <p className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-1">
                        Tu Cuenta
                      </p>
                      <p className="text-sm font-bold truncate text-black">
                        {user.displayName || 'Usuario The New Technological Republic'}
                      </p>
                      <p className="text-xs truncate text-slate-500 font-medium">{user.email}</p>
                    </div>

                    <div className="border-t border-slate-100" />

                    <div className="space-y-1">
                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setIsProfileModalOpen(true);
                        }}
                        className="w-full h-10 rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-3 px-3 text-left text-xs font-semibold text-slate-700 hover:text-black"
                      >
                        <Settings className="w-4 h-4 text-black" />
                        Administrar Perfil
                      </button>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          handleSignOut();
                        }}
                        className="w-full h-10 rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-3 px-3 text-left text-xs font-semibold text-slate-600 hover:text-black"
                      >
                        <LogOut className="w-4 h-4 text-black" />
                        Cerrar Sesión
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </aside>
    </>
  );
}
