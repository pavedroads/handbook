---
kind: understand
says: Who works here, what the five apps do, and where £20 goes.
owner: platform
look-again: 2027-06-25
needs: [apps]
---

# The company, and a payment of £20

Paved Roads takes card payments for small businesses: cafés, clinics, shops. It is invented, and so is everybody in it.

## Five teams

| Team | Does | People | Its buddy team |
|---|---|---|---|
| Platform | builds the way that everybody else uses | Priya Nair, Tom Okafor, Elin Berg, Mateo Ruiz | Security |
| Security | writes the rules, and decides what leaves or enters the firm | Amara Mensah, Daniel Cho | Platform |
| Checkout | takes the payment, and gives it back | Sofia Marques, Yuki Tanaka, Leila Haddad, Owen Price, Ben Whitfield | Settlement |
| Settlement | keeps the books, and pays out | Marta Nowak, Ravi Shah, Chloe Dubois | Checkout |
| Merchants | the page that a café opens in the morning | Ines Carvalho | Checkout |

A buddy team reads changes when nobody of the own team can. It is how somebody who works alone still has a second pair of eyes.

## Five apps

| App | Its job |
|---|---|
| `payments` | takes a payment, and knows what became of it |
| `refunds` | gives money back, once and never twice |
| `ledger` | the books: every movement of money, written down for good |
| `payouts` | sends each café its money, once a night |
| `merchant-app` | shows the café what came in |

The code of each one is public, in [a repository of its own](https://pavedroads.github.io/handbook/look-up/repositories/#apps).

## Where £20 goes

![A guest pays £20 for lunch. £0.33 stay with the firm, and £19.67 go to the café.](../drawings/payment.svg){ .wide }

1. A guest pays £20 in a café, on the page of the card processor. **The card number never reaches us.** We get a token, which is worth nothing to a thief.
2. `payments` writes down that the payment is good, and tells `ledger`.
3. `ledger` books two lines that belong together: £0.33 are ours, £19.67 belong to the café. We take 1.4% and 5 pence of each payment. It never changes a line. A mistake is put right with a new one.
4. On working days, at half past two in the night, `payouts` asks `ledger` what each café is owed. It sends one file to the bank.
5. In the morning the café sees £19.67 on its page.

The money of the cafés is never ours, not for one night. The law asks us to keep it apart and to compare our books with the bank every day. That is why `ledger` is critical and gets the strictest care.
