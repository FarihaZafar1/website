import { useState, useRef } from "react"; // Added useRef
import { motion, useInView } from "framer-motion"; // Added motion and useInView
import Header from "../components/Header";
import InstagramFeed from "../components/InstagramFeed";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { founders, teamMembers } from "../data/about";

const AboutPage = () => {
  const fadeInUpVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      
        {/* About Banner Background */}
        <section className="py-24 bg-muted/30 relative overflow-hidden">
        
        <div className="absolute inset-0 z-0">
          <img
            src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQBAAMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAAEBQIDBgABB//EAD4QAAIBAwMBBQUGBQIFBQAAAAECAwAEEQUSITETIkFRYQYUMnGBI0JSkaHBM2JysdEVgiQ0U5LwBzWy4fH/xAAYAQADAQEAAAAAAAAAAAAAAAAAAQIDBP/EAB4RAQEBAQEBAQEBAQEAAAAAAAABEQIhMRIDQVEy/9oADAMBAAIRAxEAPwDTrVq1Uoq1eKyUO0qNJrtElzsIOcU3l0qRcm3l7Qfhek2nMFuQCQODzTqO4kj+EkCsuusqpC+W37MnfE0Z8/CqJLZWU7kWQVo4bntiElUNn0oS4s4zqARD2YKk8U51o+MzNpSP3ojsfwBoVrea3fMiMSOki8MPrWtksJ4/iRZk816ihTCpJTn5P1qoNL9OupnbYSHB+9jH5jp9aMeANyeTVkcCRtwm05q4qKZgGtwBxVXejyT0FMZWjjTdKQg8zQcF1b3bbIZFJOcA+lIL7S+MaMAFbcPvDpXkdz2LZRuvUeBqie0kiXcnI9KBa4Eee07oHiKBkrSRahwATkeVEC8QKGZJAD0OOtZiO5jKiRJNwPiDxUvfpppI4EOY/Q9PlS0flo5NUjRTsB/3cUqn1EyudzEnwAHFVLbF+Tyf5uavS0wP8VclLZApnmc4RcDzJrmilmGZJGPhgcCmMVttOcVesA2DIHXNVOU2lSWSh+6oU+PFWi1A3jHJFMxEDISK8CqCT6VX5TpeluCDx1Bq6K22jyooA46DNTSGRhnaeB1owaFSIKSD5UPKAOxHhuH9qOmRopSrYzt8KAmPMH9Q/tQCzU1zKmPwkfrVCIQeaMuxmVSfUUBqt/DpFos3ZmWV32onRQfM+lRVIahPa6fCbi9bCfdQfE/yFZmz9oLjUNaTtvs7dgUjhHRfEfWleoXVxfXTTXLl3Pn0A8h5UNCTBdRTKOUYGr/KNfWNJkZ7QBlxtbAPnV1y+BmgtDm3xyKDuA7+fQ1Tq1zJFMQfgbpip+KVrUxVUbh1ypBq5Rmpl1S2GMSOQfAZHOOaKjuGjm72Sh8qW3UrRQ7likcMcHYucfOowXaiTsz3TjG0jBGax6s31txJjWWTAyocjmp3X/uTc9Ij/eltrZm4KSKzhxgDnrR8/Goy5IH2WAD86jm+FZ68W4kiPDEj1oolbq1LSIuc0vkyRuweDzR1nzZn+qn7E2QBjs5HBOVVAcfU1WlzCzbR3T+lWSjdNKP5FH96pituOldHHsRbi6eFJoiWRZCo7pBrJQLPa6k32DIolyGB4PmK2CQlSNvd+VBajp809xFLBKsZVw8hZc5wfD5ii8lOlnbsCUXjjIoW9FtcKyXMe0n7yeNNYY1mt5pmCnaxx3fCgLhQU8BxnipVC1dFWOFEsxvhUcKvBA+VF2FsIpVG3BGevWrkBUgqxHQcUZvLSqGAJA+LHJpZ6rfF8KAr9MVZtx0FdbDIb0NXxLl+RW8njG1WEboBVi28jLjgYojaMqceNW7RuPyNMFsCCSYAn7pNGrbRDBCZ+dUWy4nHH3SKPA4oCGxRjCgfSvWOQR5ipEVFvH+mgizUOLjPmgpRP8UHzzTfUf4wP8opPcfFFjwzRVQFeOFddxC8nqaA16AXmkTKo3ELvT0IOaOnhWe4jjZATnx5xVptmj7mAVwRx0rOqfPBb74ww5zVlto1zfSBIIiQTgsRwK1lnottbw77tlYbjhR5eFGwTTSDs7KNI1GQHxwPkKq9eeJ/Ie2s7jRru1tJpFLPGoz03ccj9KXe0tw66pYxxuNhD7wOvpTW6tpLi6ZLm6le4+OGcnoPEAdBg+QzzSyeJJLlDdIgulz3l4V8+NRprIQ0Rybd8/ykNRKTp94sn9SkVJRVg60jMdAuIFklyVfKgYpu8FjcnLoFPqKSaaBmTjGcDijYnJXJOSCQM1jfq88Nba2VGHYyjHlil9/C9xdzKsZYhR0ozTzulBPhUUdkvbplJyAtOfC/0juYXhgVUVw+8BhzyvrXil4mbsXdOfumnr3hGN6qwHXNDXLW0tmzKEjfPGD1pWxU+hNOlkmVnkO5jgf3plBHucDnFAafHglQc8r4U4t4ysi10/znjL+n/pHsVErr+EgV4Y1BGB94/WidhM0jeBYf2rx4zkeWWNWgutOdPvPRz/egpBmMnoAMUwijMVlfK3ixNBJfLD9i0G8MM7/AVz9VrygQVxgeNXdJjjwUD9BUGZS+R0NWEgzsB16foKUqh9guQx9f2oxI8GqNMXKMfHdR/FdHPxjUNtSI8cVxI8aouHBTajHdngKaYdEmHVvpRFRUZAPpU6A8qDDqfSpmh5nwuCcZB58qAA1EgyL3gDgcGlspSOMNIvAJOfMVZqCzK252XPnQMtyJIGWQKML03eFZddNOeXu1Fk7QMxbBGCMYzQ11eKIXVSWlziMdOTXtuQ1svZDJI65OfSs9etdw6ooBXCqezUjox+8f2rPrpfMWW2oSXs0P2T5O5mBYAxgHHP1p9p2ey4AHJHFZXSBNKZWiXYmdpkA5kIPJz5D960umswVd7EseoxRyXciy9UyBCjBZUbKHwz/ig5BHewkMmGHxKeqGrrp8PUTFuCyRvskHiejehq0PEFTFCrf2v/V/NGH7VYLy1x/zEf60aMH2b7NxH1q+KYbRg4zzVFpG08Ze3RpY843RgkV41tcAECNxxx9k3nWNs1pJ4baPqFtLfG1WQe8KCShBBqq71H3W+uEVAzPgDPhilWle928kYureRFDlmkVyeOeOgPlS261ONNZcTyAF/Pgn1o5/4JPWjgn9+kMLFI2YY868utJmWFDvU7T5GlMrAHdG481INPheS3GlxFcmTJGfPFHXKtzx2kK3bFZME9oB9MU/VRuFZ6wmKT7mXgNk+fSnK38JbgP+VdH874w7m3RgUDpUJOEY+VVi8i8yP9teS3ETRnEg5q7U4CMhls7tmOTuOKTTfA3e5pqCq2NyM9STz5UkmIZC6MGTGeOmKwaRcDt2d6igP+MkA9aCUbpYvKi8n3t/rSqjKzeUv2UTBAF3E4zmjRbueXnc+gAFB6WPtpP6BRN/f29hF2k74HQKOpNb8/GV+rRbRZ5Usf5mJq0IoHAA+VZo+1i7v+UcL4ZYZp/ZXUV5As0DbkYfWnowRXV1dTJ4fGg7n4V8zmjDQlz8C/OnCJNRSQ5U3Bbu4C/+Cs3dvHC4hHaSRrxvc8Y56efXxrUapCxwyAYxSG8i3x7JsbTzx4Gufvm624swI1y1tLFBJLyWCq2Rls8VDUrWKMPchyJkXGZHyKDfTpLiSSS67Xs0ztuHIAQeXnj/ABS6S1vpLgRyWzkLhh2r4Ufr+1ZW41aOymgjtlW1X7Hb8XHXxFWae6q5VWJzk5JpF31URERocEhUOQRxRenzrC4Dy5xwSR0q+azsphdNl6gt8sdxDAAN788+AHjVVxcRuqSQsSobBbHBx1rNaVfPd67LIzZUd1R6VaWtVKtWOqQ8Q63bf9i/4qa3VonW5P5L/ilgSmvprNGSOQqBg4z50J/q94p2i4cH51dLcaXKGEszknHe3AZxVTvpiqcO3pk1h1/O7rbnqY5dVu5JlWS5kZfLNX3FtbXcae8xI+BwzDkfWkrypJdK0AYKBglqeQMezG4ZGPLNVxD6CtZ2vZ7RuRR+CQ0Xb3slnGgt5MIh+HdkEVF2H4M/NAapLdcRA+fcAq0ns3tNa2uwXcSDeMhhjveFGWWu2N3jsolGRxuAGflWWutKttXtI0uGlARu72WMjI9fCjbPTooOyRPeMIAFzsFL3fCs5xqhPD/0hXNNDtJ7Pp60nu+3jYOGnJ2MdpIx0wD6+HGaTTuxmEpnKlJIZGGWXcORICQOhzkeoHpTzus/D3ULxWCokZUN3WHmpqiKx2WghgAREXCgnpVlpPDIdqrFxxgyMT/aim2IjNt2/i+0b9qeYez/AAu70V5DERkt020Tsft2c4wSeh6VCVF37lXDbdu4sxOPqarWVRcpDGoz1NGCnGnzLGlxM3IRRmsn7Saiby6LDKoq90Z6U61LU44IZI92S/ATyArIXLF1Zm4PUHNX+inKasvxdmN2PiHU8Vr/AGKkJiuUzxuDYrGrDcKQ03ZGM/hzuprpGoNYXAkXlejL50SlY+iCuoeyu47y3WeI91qF1a9ktEBjQ4PWTGQtaagxbpQ1z8ApD/rbhtzXD7V6gRrj+5pfee0k4Ym2mXaQcmaMDHyxinKMPbw9w/Ks5dnkf+eFW6Xq8+odqkzROFXO6MYA9KlKiBCWBLY8qnqr55A2chkiug5ZtjAL6cUqujLb7jBavJbng4+JSPL0o6S5eFXjNtIASp3AZHWi1uopIB2RVTg9PP8AzWFmtdxlPfnvbyGDsLiIIclyo4z4fKmRsiyb7YOHAyC/3qMis01G5HbbXii5kJHU+X1p0rKoCoAFx0C+FH5K9MxIjR6Ss5XMaxM3PiTkAfnSbRNH1Gy1B5LiA7MjBHPhWgmmWLUYNGmbEJufeBzjMfxBc/11o5cEHdz5HFVL6i+MWljA3wQFvoasNpBEBmJMnwyCRUEjuCu4PGF8wpP71ajBCA10Ax4wFUUvRibWsIiyIk9elV6sqpcKqrjudMir5I8RM3ayNx+LiqtYH/Fj+gUdfFc/Q9lFI0nwjHqRWitkcRjun6GsnJcFJAq4PnRsAvJWXsLkxofAtWcbX40TmUDhVHzcVQ5kI5MY+pNeEShRvmXp12nmqWwOszE+gAp6mQVZzbFkVzuwegqnUbyPasb3YicNu+xjYn8yaCeQLJ3WblT1OaVXk57fPWj9H+Iae/sGKrqcgUDjKGiIJxMSDqid7qWUjOKGstL3W8s1yCkgRXjU9MEkZP5GnFrp1jdyTM8C7UWNVxxg4yf/AJCrl6RZyYaZbsn2ssyyluQV6fWr9QnaK1aRAGdegPjXIVjOxFCqoACjwqi9kIiYgrnPj0p6jCafVrvpJC5XplJh++KM0GYXFzGht2gBUgyOylvzyfOlV2SC1xJ2mwHOUk6fTpRel3Rtp1kkI2YPOOefWplPFd/E8F3JFJkkNwfOgp/4Zp3dj/UjI9qjzZbulRnFAajpd7aw754HVOMt1AqsLXlx/CjqoeA8SeBRT28tw8MUKlnYnao8eKZWmnQ6dE02qdpGy8h1GVSgG+iF7HT442wWY73/AJT5VK+tUumklN5cQAjmOMqQ30IpVBfds2Yy3YscqzDG71x60U1ySrH9K1nxFhRLocLZ3SRMfJoR+xFJp9OiGtW9i0MItvtO0dI+8COmC2R+lP8A3kGTr40s1B+z1RZPIhj/ALlx/ekIM08WtiskMSED8THqPLgUG11frNIBIGjVyAMHOMZ9aoScs8nPjRS8mX1k/YVPVVPFZ1K5HVN3zqh9Sl6NApHnsBNFMq46VQ6L5VJ6M0S5jlt5lWIRuJO8AMZyOv7UeOtJrGRYLkeCtw1Oh14oLWN9sd0WqRXGeFAHyB61otL1D3rTkYnLr3W/zSz2zte1tO1xzjFJvZu9ZR2Rb41xj1FRuVVmwcqzOMZgQf7m/wACpLgEB7rafDs0C/5quNXMX8YKn8i8frUozHuC7ZpCT1AppEzwosO5nkY+G56jrJPvK46bBxXs4gSIg9nv8BnvVDVkRrpSVz3POq6+Dn6RSyZDspyVwTjwFNtPlZUAY486hBBHI7Q4AEq9nnGOvT9aHte1uMmPYig43Pxk+OKyrol08Mm4Z94KjyVRQ8jwjmSR3/qbA/Sq4rMN/GvCfRABRkFnYRnJTtD5u2aDLmuYtyiFcnPRQTR2j26S3ge6tXAUZVpFIGaawmIYEaqo/lFFJtPr86Im3Xk69q0uOVeEJ9Q1dpqSQwyCQAMZGbg9R4f2FWYx14+tSXqCnJ/StGeRIvhySccUtvNTshKLaS4jaU94QqwL4HU4oy+to7y2kt7kEo4wdjFT+YpBYewul2Fy19pe4XBB7rtuIz15PWn/AIWCN1iYvsnk5OSr9D9Kqi2BlA3bgeuOP8VS9kXlLCVxtOGU+HzBFe75ISkTx4DPgOGBH6VMM20e5k0m0ftcCNGZjtOQo68/QGr7vXrbUNLkELo6SLwV5BrP+0Fy4jsoIy6ma6VWK5+HByP1q9NL91IdJZiiLgJ93A8cAdapKzSLkW19HKuWCZzg031HVhcW7oAdjDBBrI+zs3bWTTxRSbO+mChDbt2eho+a5AtyrZU88Hg04RoJQnYoCSq7QueuMCr+3/iY6gc0necb4e8B0xzVyzj7fnOKrRiAuD2yYPBavdYUy28cqdcGJj5eIP5gUtSYGWPr1HXim8YW5iltZCMS8Lg9D5j60aMKbKfto+0H3sEjyPjTaNsh8EfGfGo6Z7M3yB2u5EiVn3KuMn1z5c801bR4sg9oSc5zjFTQWM1UO1N30pP+q35UHNpMv3HRvnmkCyRqZabfh0WKVsMvAY+NL7m1uYfjib5gZoJ3wRzg0G0mrRrcWLp4+FfOoGNpeSLjvI+8VpZdUkitn7QGQKuceJrNX80dxPDew8RyNgj5+FZ9K59aMI5PekRR5Kn7mrBHGMdqHfJwCx4P0qqLKc5JbzYZq3tIwQWfvn8Rq0LpQq2zhFCjH3Rio6n/AMyP6BXs5Hu7gHPdzVOqSos4LsFAUdTToinO0hsdDVd9b9sDPZScsSzoT4nkkfWk2pe1GkWgMbXTSSD7tuNxz/b86Sr7bM0pWLTZnX7rGRQT8wBgVP4taTrGlCXq9RgfOpie4j+LNC2GpteQLL2LKT4MeRUrm6ughEKID+IjNT+VTsyttUZD3ietPtPvllwS3/3XzdPfGuN0lw+fIYANaGwu3hXEvTHWjMG6+jWsto0WZEHaeDEZqLTEtlsfJRgflWd0vU4512McSDpz1HpTkd0jd8JHBq9RixmySQMelRJI8fyqJcCoFiaAldRpON7MFlHST8XzpVPaSl1E7JEEcMcnJPlTEgff/Kq7y2S9h7KSSWM54liYBlHlnHSgFOof6e17bg5luIvhzk7ecngdPmaYyTRmB1kjcOUO0PMcHjw5FISlzY69c27k2ulrADDJGTl5MjOepORnwofUtR7KA7JZHXqqlCP2Aqkm2hxK1iWmScSMxJaKTaPDwzj9KP07FwZUO11Vyo7uGA9az2jXiiM29zey2wHOOzyzgjOc84ppodzex67c28ASXR2iV45l67/EH/8AKMIzk0uAkOsag48B0oaTSwgfsXdS47xznNO92QPGoNyKk9ZV9FaMgxTSgjGATmrD7zDgiPvqwZefGtAyZ60NNCvlx60aBVrr8EqIk8ixzEd5CcZP70YLqJxuDcVm57aN1IkUEfKgOykt2U2NzJBnPcPfTj0PI+hFPRjZllPQionBrJrq9/bt9vb9on44Dz+R5ouD2itJSVMwRx8SPwRSB8QM8flQV3YW9wDvRQ3mOKCOrw/dlU/7hUG1WM9HBHzoALUNKeMNsPaJjoetYRdw96sQe8jl4wfMc19Cl1EMOq4rPaxHZvKb0qO1VSAVPJyPHzpdHyIMpzteQbvwr1/KrYY2JyIsfzSn9hVKSCJeAIx54xmvcNKwYK7LngscA00i5gzQyEyZ7p7o4ArE/wDqLbXN3rVukG/Z7v3lBOCc1splYW75cDuk4UcVVq1ukt3E5HPZDmnuFHz7T/ZWRwDLwPKtZpfs3awKMqCceNMEjEfKHJ8jRC3IK4AHHXNTe7WmYsWwQQttQLgDGKWSJtOGoySUEglm48M8VTcXClftSPoOaRgprZSMgYPhiut5NjdnIuRVscqMMA5/aukTeMpwRRAvFu6Dt7QnC8lfEfKmmla4ZWEc74xwSB4+tLtPnw4V+oou/wBOjucTW5EdwOhHAb50w0cc0cn8LAz+tW9fh5rH2eoT2czQ3SlSvGCa09nexzopHj50wK2+fNdXoOflUT6UBCeGO4TZIo9D5Vmdb95tQ8LIrRkcE9GFajrQerwe9WEsSECXYezJ8GxxThWeFEF0EudskABEaDO3BPdA5prb21u+JEASTwkj7ppJ7CaHrP8ApMj6im6QXGFDtkkY8/GtSdPnbcnuwV14wKfuo2E3sX7Sv7QR36zwmOazuDGx8GBzj68HNaMmh9O0lrJZBHCAXbc+3x9aIkhkCbtpwDyaKWoE1VJjFcWI61VK/HFJQe4I2GljN9ooxwAcnyo+Y5U0i1WU26FpSyr4MBnFICXOMEkCkwUS6rNuQMPEEdOBSuH2l7MkTTEY8ZEOPzr1G1Sxv295SGeFWIeZXwzA9OKeAw1K0VVWW1t4mkXOYzwJF8vQ+Rqu0NjeQ9pCjLhtroWIZCOoIq3/AFGB+C+z0bivUaEszps3N8RX73lmgItaQeTf95qt4IY1ZlXkDgnmrmb0NUzt9m3ypWCGCosfwrk/iPJqoM0swVmbbnoDXtdQkfL/AAX/AKCKjqBIaP8AoFdXUdfD5+gNxL4z1oW3neWSQMcbWwMV1dWbQXG5de8B1qiVRk17XVZAmJikDocHpjwpipOBz1Ga8rqKHj91ww4NPNLkZ0UNzXV1MGusabbXGm9rImJETKuOo9PlWR064lRsK5AHhXV1HXwc/WqsZnkUhj0o4dK6upQ69HSl19IwVq6uooaHQuLFhk4Eyj9KLaQtqZU4witj8zXV1Xz8Y9LITwflV92oEbgAAED+9dXVpPiLSa6RQTgfdpa/If06V1dUdNOSrXLl7TTppotu5TgZFZ+3RpoVuZ5XkY4cqxG0+mPKurqRjPajSLKAW0sMITtoTIUB7qn0rN+1ALXaQ7mCMeQpxniurqUDNXV1cWTsIpmZR4P3qO026kuojJJhWH4eK6upii3vbiFlVJDg+fNG+8uzFGxgjyrq6i/Eyv/Z"
            alt="Modern aesthetic clinic interior"
            className="w-full h-full object-cover opacity-50"
          />
          <div className=" /70"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center text-center h-full">
          <nav className="text-sm text-muted-foreground" data-testid="breadcrumb">
            <a href="/" className="hover:text-primary">Home</a> 
            <span className="mx-2">/</span> 
            <span className="text-primary">About Us</span>
          </nav>
          <h2 className="text-6xl font-extrabold text-primary mb-4 leading-tight" data-testid="heading-hero-main">
            Your Journey to <br /> Wellness Starts Here
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mb-8" data-testid="text-hero-description">
            Discover a sanctuary where advanced medical expertise meets personalized care. At MEDX Clinic, we are dedicated to enhancing your natural beauty and well-being.
          </p>
          <Button size="lg" className="text-lg px-8 py-6 hover:bg-brown-hover" data-testid="button-hero-appointment">
            Book an Appointment
          </Button>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.id}
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid={`label-founder-${founder.id}`}>
                  Our Founder
                </div>
                <h2 className="text-4xl font-bold text-primary mb-2" data-testid={`heading-founder-name-${founder.id}`}>
                  {founder.name}
                </h2>
                <h3 className="text-xl text-muted-foreground mb-6" data-testid={`text-founder-title-${founder.id}`}>
                  {founder.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid={`text-founder-description-${founder.id}`}>
                  {founder.description}
                </p>
              </div>
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={founder.backgroundImage}
                    alt={`${founder.name} background`}
                    className="w-full h-96 object-cover"
                    data-testid={`img-founder-bg-${founder.id}`}
                  />
                  <div className="absolute bottom-0 right-0 w-64 h-80 transform translate-x-8 translate-y-8">
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover rounded-lg shadow-2xl"
                      data-testid={`img-founder-${founder.id}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid="label-team">
              OUR TEAM
            </div>
            <h2 className="text-4xl font-bold text-primary mb-6" data-testid="heading-team">
              A Professional Team Of Experienced Plastic Surgeons & Therapists
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
             Our team of certified aesthetic doctors, plastic surgeons, dermatologists, and skin specialists work together to deliver exceptional care. With years of experience and international training, we ensure safe and beautiful results for every client.
            </p>
          </motion.div>

          {/* Team Cards in Alternative Layout */}
          {teamMembers.slice(0, 2).map((member, index) => (
            <motion.div
              key={member.id}
              ref={useRef(null)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeInUpVariants}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="text-sm font-semibold text-primary mb-4 tracking-wider" data-testid={`label-team-member-${member.id}`}>
                  Our Team
                </div>
                <h2 className="text-4xl font-bold text-primary mb-2" data-testid={`heading-member-name-${member.id}`}>
                  {member.name}
                </h2>
                <h3 className="text-xl text-muted-foreground mb-6" data-testid={`text-member-title-${member.id}`}>
                  {member.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid={`text-member-description-${member.id}`}>
                  {member.description || 'An experienced professional dedicated to providing exceptional care and achieving outstanding results for our patients.'}
                </p>
              </div>
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={member.image}
                    alt={`${member.name} background`}
                    className="w-full h-96 object-cover"
                    data-testid={`img-member-bg-${member.id}`}
                  />
                  <div className="absolute bottom-0 right-0 w-64 h-80 transform translate-x-8 translate-y-8">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover rounded-lg shadow-2xl"
                      data-testid={`img-member-${member.id}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Learn More Button */}
          <motion.div
            ref={useRef(null)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeInUpVariants}
            className="text-center"
          >
            <Button size="lg" data-testid="button-learn-more" onClick={() => window.location.href = '/our-team'}>
              Learn More
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Instagram Feed */}
      <motion.div
        ref={useRef(null)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUpVariants}
      >
        <InstagramFeed />
      </motion.div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971557115393?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20your%20services."
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40"
        data-testid="link-whatsapp-float"
      >
        <i className="fab fa-whatsapp text-xl"></i>
      </a>
    </div>
  );
};

export default AboutPage;