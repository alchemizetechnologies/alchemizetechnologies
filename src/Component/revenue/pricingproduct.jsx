import { Link } from "react-router-dom";
import MarketingFooter from "../shared/MarketingFooter";

const pricingFactors = [
  ["Understand fixed and variable costs", "Include packaging, raw materials, shipping, production time, rent, permits, salaries, and other costs tied to making and delivering the product."],
  ["Assess the market and competition", "Compare comparable products and determine what differentiates your offer, from quality and support to brand and buyer experience."],
  ["Know your buyers", "Use buyer personas, surveys, interviews, and sales feedback to understand preferences, budget sensitivity, and willingness to pay."],
  ["Set a profit margin and revenue target", "Choose a realistic margin, estimate annual costs and sales volume, and calculate a price that can support sustainable growth."],
  ["Test, learn, and adjust", "Monitor win rates, sales velocity, margins, competitor moves, and buyer feedback. A product price should remain flexible as conditions change."]
];

const retailModels = [
  ["Markup pricing", "Markup pricing, or cost-plus pricing, is a simple method where a fixed percentage is added on top of the production cost for one unit of product (unit cost). It is most often used by companies that sell retail products."],
  ["Keystone pricing", "Keystone pricing is when you sell your product at double the cost of goods sold. It is simple, but depending on the product, the price could be too high for the value customers expect to receive."],
  ["Penetration pricing", "A penetration pricing strategy is used by new companies that enter the market with an extremely low price. The goal is to disrupt businesses in the market and entice customers with a price much lower than the competition."]
];

const softwareModels = [
  ["Flat-rate pricing", "Charge one price for a product or package. It is easy to communicate and understand, though it may limit the value extracted from different customer segments."],
  ["Per-user pricing", "Set the price based on the number of people using the product. This can align revenue with adoption, but it may encourage seat-sharing or churn as costs increase."],
  ["Tiered pricing", "Offer plans with different features and limits. This can serve buyers with varying needs and budgets, provided the tiers are distinct and easy to compare."]
];

function PricingProduct() {
  return (
    <>
      <main className="pricing-product-page">
        <header className="dl-article-header">
          <div className="pa-container">
            <p className="pa-eyebrow">BLOG · SALES · PRICING STRATEGY</p>
            <h1>How to Price a Product That Your Sales Team Can Sell</h1>
            <p className="dl-article-deck">
              A practical guide to choosing a price that supports profit,
              reflects customer value, and gives your sales team the ability
              to win deals consistently.
            </p>
            <div className="dl-article-meta">
              <span>Written by Sean Higgins</span>
              <span>Updated October 23, 2023</span>
            </div>
          </div>
        </header>

        <div className="pa-container dl-article-layout pricing-product-layout">
          <article className="dl-article">
            <p className="dl-article-lead">
              A good sales team is like a high-powered engine, but pricing your
              product poorly is like sticking that engine in a lawnmower instead
              of a Lamborghini.
            </p>

            <div className="dl-callout">
              <strong>There is no universal pricing formula.</strong>
              <p>
                Finding the right price for a new company can seem daunting, but
                knowing how to price a product is fundamental to your success.
                Here are some tips you can use to help your team get the deal
                flow they need to hit their numbers.
              </p>
            </div>

            <section id="product-pricing-formula">
              <p className="pa-eyebrow">BUILD YOUR PRICING FOUNDATION</p>
              <h2>Product pricing formula</h2>
              <p>
                Given the range of potential pricing strategies businesses can
                employ, there's no definitive method for pricing a product. Any
                formula you leverage will hinge upon several factors, including
                your industry, business size, structure, and broader business
                model.
              </p>
              <p>
                That said, there are a few elements that consistently play into
                how most products are priced. These components have a place in
                almost every pricing formula. Here are the key points to consider.
              </p>
              <div className="dl-capability-list">
                {pricingFactors.map(([title, description], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="fixed-variable-costs">
              <p className="pa-eyebrow">STEP 1</p>
              <h2>Understand fixed and variable costs</h2>
              <p>
                Cost might be the most fundamental factor in pricing a product.
                No matter the industry standards, trends, or competition around
                your product, your objective will always be to make money. To
                do that, you need to know what costs you incur when you produce
                your product.
              </p>
              <p>
                Consider your variable costs, the ones that change with your
                level of output. These could include the costs of packaging,
                raw materials, or shipping. Also assign a dollar value to the
                time you spend producing the product and factor that in as well.
                Time is money, so know how much yours is worth.
              </p>
              <p>
                Then consider your fixed costs, the ones that remain the same
                no matter your volume of production. These could include the
                rent for your facilities, permit costs, or employees' fixed
                salaries.
              </p>
              <p>
                Take all these costs together to identify what producing your
                product costs on a monthly or annual basis. Use that figure to
                understand what it will take to consistently make a profit.
              </p>
            </section>

            <section id="market-competition">
              <p className="pa-eyebrow">STEP 2</p>
              <h2>Get a feel for your industry and competition</h2>
              <p>
                It's important to remain mindful of the competition. Find out
                what people are willing to pay for comparable products and use
                industry standards as a reference point.
              </p>
              <p>
                That sets the stage for a process that takes critical thought
                and self-awareness: identifying what differentiates your product
                from the competition and factoring that differentiation into
                your price.
              </p>
              <p>
                If you're looking to sell at a higher price point, be prepared
                to convince consumers that your product is first-rate. If you're
                trying to sell at lower price points, be ready to show prospects
                that they won't be compromising quality for value.
              </p>
              <p>
                If you can deliver that messaging, you might price your product
                higher or lower than your competition. No matter how you plan to
                price relative to competitors, always understand where your
                product stands in its space. Determine both your public perception
                and your competitors' public perception.
              </p>
            </section>

            <section id="buyer-personas">
              <p className="pa-eyebrow">STEP 3</p>
              <h2>Get to know who is buying</h2>
              <p>
                Every product has a target market. There are specific buyer
                personas who will be more receptive to what you offer than
                others. These personas have different interests, sensitivities,
                values, backgrounds, and, most importantly, purchasing habits.
                Get to know who is most inclined to buy your product and take
                that into consideration when pricing.
              </p>
              <p>
                Surveys, buyer persona interviews, social media, and several
                other tools and tactics can help you understand who you are
                appealing to. Understand their priorities. Are they willing to
                pay more for premium quality? Are they looking for deals? Do
                they tend to be loyal to a brand?
              </p>
              <p>
                It won't be easy, and it might take trial, error, and effort to
                land on definitive buyer personas. Still, if you stick with it,
                you will put yourself in the best position to hit the optimal
                price point for your product.
              </p>
            </section>

            <section id="profit-revenue">
              <p className="pa-eyebrow">STEP 4</p>
              <h2>Identify a profit margin and revenue target</h2>
              <p>
                The most attractive figure when pricing a product is profit.
                After conducting competitive research, determining your product's
                place in the industry, and getting a feel for who you are selling
                to, you should come up with an ideal profit margin for your
                business.
              </p>
              <p>
                This process can be difficult. You need to choose a grounded,
                realistic figure that still allows you to operate, expand, and
                maintain the business, a margin that you are comfortable reaching
                and capable of reaching.
              </p>
              <p>
                Once you have that figure, add it to your estimated fixed and
                variable costs. The result is your revenue target. After you
                have that target, it is relatively easy to determine how it
                fits into the overall pricing equation.
              </p>
              <div className="dl-instruction-card">
                <strong>Example calculation</strong>
                <div><span>1</span><p>Estimate your annual revenue target.</p></div>
                <div><span>2</span><p>Estimate how many units you can realistically sell.</p></div>
                <div><span>3</span><p>Divide the revenue target by the expected sales volume.</p></div>
              </div>
              <p>
                Estimate how many units of your product you realistically believe
                you can ship over the next year. Divide your annual revenue target
                by that number. The result gives you a rough picture of what you
                need to charge for your product.
              </p>
            </section>

            <section id="trial-error">
              <p className="pa-eyebrow">STEP 5</p>
              <h2>Be ready for trial, error, and volatility</h2>
              <p>
                There's no exact science to pricing a product, so there's no
                guarantee you'll nail it on the first try. You shouldn't be
                reluctant to change your price if it isn't working for you.
              </p>
              <p>
                Just make sure you're consistently running a profit and covering
                expenses. Make adjustments as you go, and you will eventually
                reach the optimal price point.
              </p>
              <p>
                Be mindful of potentially volatile scenarios that can force you
                to change prices. External factors can shift often, including
                the volume of product you can ship, competitor prices, the
                effectiveness of marketing, or public perception. Your price
                will probably be fluid. It takes testing to get it right, and
                you may need to adjust it consistently.
              </p>
            </section>

            <section id="retail-pricing">
              <p className="pa-eyebrow">PRICING PHYSICAL PRODUCTS</p>
              <h2>How to price a product for retail</h2>
              <p>
                There are a variety of methods you can use to price a physical
                product for retail. The best method depends on the industry,
                market conditions, and the type of product. Here are some of the
                most common retail pricing methods.
              </p>
              <div className="dl-example-grid">
                {retailModels.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="software-pricing">
              <p className="pa-eyebrow">PRICING SOFTWARE PRODUCTS</p>
              <h2>How to price a software product</h2>
              <div className="dl-example-grid">
                {softwareModels.map(([title, description]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <h3>1. Flat-rate pricing</h3>
              <p>
                Flat-rate pricing is probably the most straightforward software
                pricing method. It is the practice of charging a single price
                for a solution and generally applies to SaaS products with a
                single set of features.
              </p>
              <p>
                Flat-rate prices are simple to communicate and easy for customers
                to understand. On the other hand, this model may interfere with
                your ability to appeal to and extract value from a wider range
                of customers.
              </p>

              <h3>2. Per-user pricing</h3>
              <p>
                Per-user pricing is a popular strategy for SaaS products that
                can be used by multiple users within an organization. Plans
                following this structure feature incremental price increases
                based on how many people use the product.
              </p>
              <p>
                Like flat-rate pricing, per-user pricing is straightforward.
                It also allows a business to scale with adoption: the more users
                you bring on, the more revenue you generate.
              </p>
              <p>
                Charging per user can encourage businesses to find ways to
                accommodate more users without paying accordingly. It can also
                encourage churn. Once the number of users reaches a critical
                point, the solution may stop being financially viable, leading
                customers to explore options with different pricing structures.
              </p>

              <h3>3. Tiered pricing</h3>
              <p>
                Tiered pricing is another prominent strategy for pricing software
                products. With this model, businesses offer multiple pricing
                options with different features and functionality to suit buyers
                with different needs and budgets.
              </p>
              <p>
                Tiered pricing can reach a diverse range of customers because it
                rests on an understanding of buyer personas and considers
                prospects' interests more personally. Still, businesses can run
                into trouble with this strategy.
              </p>
              <p>
                Companies sometimes struggle to create options that are distinct
                enough to capitalize on unique customer preferences. Having too
                many options can also be confusing or frustrating, potentially
                undermining sales.
              </p>
            </section>

            <section id="pricing-conclusion">
              <p>
                When it comes to pricing, we aren't aiming for perfection.
                Charging the correct price out of the gate rarely happens.
                Instead, these tips can help you find an initial price that helps
                your sales team get the product to the customer and create value
                in the process. You already put in the time to make a good
                product, so set that price and start your engines.
              </p>
              <p>
                Editor's note: This post was originally published in March 2021
                and has been updated for comprehensiveness.
              </p>
              <p><strong>Topics:</strong> Pricing Strategy</p>
            </section>

            <section className="dl-article-cta">
              <p className="pa-eyebrow">NEXT STEP</p>
              <h2>Apply your pricing strategy to connected CPQ workflows.</h2>
              <p>
                Use organized products and configured pricing rules to give your
                sales team confidence before a quote reaches the customer.
              </p>
              <Link className="pa-button pa-button-primary" to="/cpq-revenue-hub">
                Explore Revenue Hub CPQ
              </Link>
            </section>
          </article>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}

export default PricingProduct;