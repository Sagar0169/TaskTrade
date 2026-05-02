import Header from '../components/Header';
import GoldRateBanner from '../components/GoldRateBanner';
import InvestmentCards from '../components/InvestmentCards';
import FAQSection from '../components/FAQSection';
import StickyCTA from '../components/StickyCTA';
import BannerCarousel from '../components/BannerCarousel';
import RecommendedProducts from '../components/RecommendedProducts';
import DynamicForm from '../components/DynamicForm';
import GoldTrendChart from '../components/GoldTrendChart';

export const componentRegistry: Record<string, any> = {
  header: Header,
  gold_rate_banner: GoldRateBanner,
  investment_cards: InvestmentCards,
  faq_section: FAQSection,
  sticky_cta: StickyCTA,
  banner_carousel: BannerCarousel,
  recommended_products: RecommendedProducts,
  dynamic_form: DynamicForm,
  gold_trend_chart: GoldTrendChart,
};
