"use client";

import { createContext, useContext, ReactNode, useState, useEffect } from "react";

// BALANCE VARIATIONS
const balances: Record<string, Record<number, number>> = {
  "michael": {
    0: 0,
    1: 71,
    2: 142,
    3: 204,
    4: 204,
    5: 204,
    6: 204,
  },
};

const defaultLinks: Record<string, { front: string; promo: string }> = {
  "michael": {
    front: 'https://checkout.vendepay.com/2c12bf44-e181-4d33-8d72-1411ad0413cf',
    promo: 'https://checkout.vendepay.com/d257abd0-e856-4776-8b09-89de14d79536?src=backredirect'
  },
};

type LayerContext = {
  host: string,
  layer: number,
  content: string,
  params: string,
  frontLink: string,
  promoLink: string,
  balances: Record<string, Record<number, number>>,
  page: number,
  setPage: (page: number) => void,
  active: boolean,
  setActive: (active: boolean) => void,
  balanceModal: boolean,
  withdrawModal: boolean,
  setBalanceModal: (balanceModal: boolean) => void,
  setWithdrawModal: (withdrawModal: boolean) => void,
  handleButtonClick: () => void,
  handleOptionClick: () => void,
  handleWithdrawClick: () => void,
};

const LayerContext = createContext<LayerContext | undefined>(undefined);

type LayerProviderProps = {
  host: string,
  layer: number,
  params: string,
  content: string,
  children: ReactNode,
};

export function LayerProvider({
  host,
  layer,
  params,
  content,
  children,
}: LayerProviderProps) {

  const [page, setPage] = useState(0);
  const [active, setActive] = useState<boolean>(false);
  const [balanceModal, setBalanceModal] = useState<boolean>(false);
  const [withdrawModal, setWithdrawModal] = useState<boolean>(false);

  // SET LINKS
  const initialLinks = defaultLinks[content] || defaultLinks["michael"];
  const [frontLink, setFrontLink] = useState(initialLinks.front);
  const [promoLink, setPromoLink] = useState(initialLinks.promo);
  const [trackingApplied, setTrackingApplied] = useState(false);

  useEffect(() => {
    const query = window.location.search;
    if (query) {
      const params = query.replace('?', '');
      setFrontLink((prev) => `${prev}${prev.includes('?') ? '&' : '?'}${params}`);
      setPromoLink((prev) => `${prev}${prev.includes('?') ? '&' : '?'}${params}`);
    }
  }, []);

  // INJECT DUMMY LINKS FOR VTURB AND OBSERVE MODIFICATIONS
  useEffect(() => {
    let container = document.getElementById('vturb-checkout-links-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'vturb-checkout-links-container';

      // Visually hide container (sr-only style) so VTurb script can still detect it
      container.style.position = 'absolute';
      container.style.width = '1px';
      container.style.height = '1px';
      container.style.padding = '0';
      container.style.margin = '-1px';
      container.style.overflow = 'hidden';
      container.style.clip = 'rect(0, 0, 0, 0)';
      container.style.whiteSpace = 'nowrap';
      container.style.border = '0';

      const vturbCustom = document.createElement('vturb-custom-html');

      const frontLinkElem = document.createElement('a');
      frontLinkElem.id = 'vturb-checkout-link-front';
      frontLinkElem.href = frontLink;

      const promoLinkElem = document.createElement('a');
      promoLinkElem.id = 'vturb-checkout-link-promo';
      promoLinkElem.href = promoLink;

      vturbCustom.appendChild(frontLinkElem);
      vturbCustom.appendChild(promoLinkElem);
      container.appendChild(vturbCustom);
      document.body.appendChild(container);
    }

    const config = { attributes: true, subtree: true, attributeFilter: ['href'] };

    const callback = (mutationsList: MutationRecord[]) => {
      for (const mutation of mutationsList) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'href') {
          const target = mutation.target as HTMLAnchorElement;
          if (target.id === 'vturb-checkout-link-front') {
            setFrontLink(target.href);
          } else if (target.id === 'vturb-checkout-link-promo') {
            setPromoLink(target.href);
          }
        }
      }
    };

    const observer = new MutationObserver(callback);
    observer.observe(container, config);

    return () => {
      observer.disconnect();
      const elem = document.getElementById('vturb-checkout-links-container');
      if (elem) elem.remove();
    };
  }, []);

  // Sync state changes to the DOM elements so VTurb gets the current links with query params
  useEffect(() => {
    const frontElem = document.getElementById('vturb-checkout-link-front') as HTMLAnchorElement | null;
    if (frontElem && frontElem.href !== frontLink) {
      frontElem.href = frontLink;
    }
  }, [frontLink]);

  useEffect(() => {
    const promoElem = document.getElementById('vturb-checkout-link-promo') as HTMLAnchorElement | null;
    if (promoElem && promoElem.href !== promoLink) {
      promoElem.href = promoLink;
    }
  }, [promoLink]);

  // Programmatically fetch VTurb tracking parameters using the player's urlUpdater API
  useEffect(() => {
    let active = true;
    let attempts = 0;

    const updateLinksWithVturb = async () => {
      const player = document.querySelector('vturb-smartplayer') as any;
      if (player && typeof player.urlUpdater === 'function') {
        try {
          if (!frontLink.includes('v3_')) {
            const updatedFront = await player.urlUpdater(frontLink);
            if (active && updatedFront && updatedFront !== frontLink) {
              console.log("VTurb programmatic updater updated frontLink to:", updatedFront);
              setFrontLink(updatedFront);
            }
          }
        } catch (err) {
          console.error("Error updating frontLink with VTurb urlUpdater:", err);
        }

        try {
          if (!promoLink.includes('v3_')) {
            const updatedPromo = await player.urlUpdater(promoLink);
            if (active && updatedPromo && updatedPromo !== promoLink) {
              console.log("VTurb programmatic updater updated promoLink to:", updatedPromo);
              setPromoLink(updatedPromo);
            }
          }
        } catch (err) {
          console.error("Error updating promoLink with VTurb urlUpdater:", err);
        }
      }
    };

    const handlePlayerReady = () => {
      updateLinksWithVturb();
    };

    document.addEventListener('player:ready', handlePlayerReady);

    const playerEl = document.querySelector('vturb-smartplayer');
    if (playerEl) {
      playerEl.addEventListener('player:ready', handlePlayerReady);
      updateLinksWithVturb();
    }

    const intervalId = setInterval(() => {
      attempts++;
      updateLinksWithVturb();
      if (attempts >= 30) {
        clearInterval(intervalId);
      }
    }, 1000);

    return () => {
      active = false;
      document.removeEventListener('player:ready', handlePlayerReady);
      if (playerEl) {
        playerEl.removeEventListener('player:ready', handlePlayerReady);
      }
      clearInterval(intervalId);
    };
  }, [frontLink, promoLink]);

  // PLAY SOUND
  const handlePlaySound = () => {
    const audio = new Audio('/songs/caching.mp3');
    audio.play();
  };

  // HANDLE BUTTON CLICK
  const handleButtonClick = () => {
    if (active) return;
    setActive(true);
    setTimeout(() => {
      setActive(false);
      setPage(page + 1);
      setBalanceModal(false);
      setWithdrawModal(false);
    }, 500);
  };

  // HANDLE OPTION CLICK
  const handleOptionClick = () => {
    if (active) return;
    setActive(true);
    setTimeout(() => {
      setActive(false);
      setBalanceModal(true);
      handlePlaySound();
    }, 100);
  };

  // HANDLE WITHDRAW CLICK
  const handleWithdrawClick = () => {
    if (active) return;
    setActive(true);
    setTimeout(() => {
      setActive(false);
      setWithdrawModal(true);
      handlePlaySound();
    }, 100);
  };

  // NEXT PAGE
  useEffect(() => {
    if (balanceModal) {
      setTimeout(() => {
        setPage(page + 1);
        setActive(false);
        setBalanceModal(false);
      }, 2000);
    };
  }, [balanceModal, page, setPage, setActive, setBalanceModal])

  const contextValue = {
    host,
    layer,
    params,
    content,
    frontLink,
    promoLink,
    balances,
    page,
    setPage,
    active,
    setActive,
    balanceModal,
    withdrawModal,
    setBalanceModal,
    setWithdrawModal,
    handleButtonClick,
    handleOptionClick,
    handleWithdrawClick,
  };

  return (
    <LayerContext.Provider value={contextValue}>
      {children}
    </LayerContext.Provider>
  );

};

export function useLayer() {

  const layer = useContext(LayerContext);

  if (!layer) {
    throw new Error("useLayer deve ser usado dentro de LayerProvider");
  };

  return layer;

};