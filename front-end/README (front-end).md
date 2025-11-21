# Dalhousie Consulting Association

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## CSS Styling Guidelines
Most spacing uses multiples of 5 with vw or vh (usually 5 or 10). There are some pre-made margin and padding utility classes, but there is also a lot of custom spacing and other CSS
A spacing utilty class will be named [p/m] for padding or margin, [x/y/l/r/b/t] for directions - left, right, top, etc. (x = l & r | y = b & t), a dash, [5/10] for the viewport height or width, a dash, and [h/w] indicating if it's the height or width.
Example being "px-5-w".
There are also utility classes for centering text and items, since they are common occurences. 
I would recommend using utility classes if 2 of more instances of the same CSS rule occur for different elements. Otherwise standard CSS is fine. We also can not always use utility classes due to breakpoints for mobile devices.
For best practice, try to use vw and vh over %, px and em. px is fine in some places where the content will be the same size for different screens but we want this to be a responsive site.