export interface ContentItem {
  Title: string;
  Description: string;
  Image: string;
  Link: string;
  Date?: string;
}

export interface Content {
  Projects: ContentItem[];
  Talks: ContentItem[];
  Posts: ContentItem[];
  Videos: ContentItem[];
}

export const content: Content = {
  Projects: [
    {
      Title: "Istio 101",
      Description: "A quick introduction to Istio and how you can use it to supercharge your microservices on Kubernetes. Goes through installing Istio on a Kubernetes cluster, and then using its various features with a demo microservices deployment.",
      Image: "https://avatars1.githubusercontent.com/u/23534644?s=400&v=4",
      Link: "https://github.com/thesandlord/Istio101"
    },
    {
      Title: "SlackEngine",
      Description: "Easy to use Slack Inviter running on Google App Engine",
      Image: "https://cdn-images-1.medium.com/max/1200/1*TiKyhAN2gx4PpbOsiBhYcw.png",
      Link: "https://github.com/thesandlord/SlackEngine"
    },
    {
      Title: "LogPipe",
      Description: "Simple service that will let you pipe logs directly to Stackdriver Logging",
      Image: "https://www.gcppodcast.com/images/post/stackdriver.png",
      Link: "https://github.com/thesandlord/logpipe"
    },
    {
      Title: "Multiplayer Simon Says",
      Description: "A real-time, internet connected Simon Says game using gRPC and Kubernetes. Works on the computer, phone, and even physical devices!",
      Image: "https://github.com/grpc-ecosystem/grpc-simon-says/raw/master/game.png",
      Link: "https://github.com/grpc-ecosystem/grpc-simon-says"
    },
    {
      Title: "Kubernetes Workshop",
      Description: "Get up and running with Kubernetes on GKE with Node.js",
      Image: "https://upload.wikimedia.org/wikipedia/en/0/00/Kubernetes_%28container_engine%29.png",
      Link: "https://github.com/thesandlord/kubernetes-workshop"
    },
    {
      Title: "Firebase Plays GCP",
      Description: "Twitch Plays Pokemon Clone with Firebase and GCP",
      Image: "https://github.com/googlesamples/Firebase-Plays-GCP-2016/raw/master/example_game.gif",
      Link: "https://github.com/googlesamples/Firebase-Plays-GCP-2016"
    },
    {
      Title: "sandeepdinesh.com",
      Description: "Code for this website!",
      Image: "https://pbs.twimg.com/profile_images/634830068489957377/G8Qzu2DP_400x400.jpg",
      Link: "https://github.com/thesandlord/sandeepdinesh.com"
    }
  ],
  Talks: [
    {
      Title: "Microservices in the Cloud with Kubernetes and Istio",
      Description: "An introduction to Kubernetes and Istio and how you can use them to create cloud native microservices. Goes through making a Docker container, deploying a Kubernetes cluster with GKE, installing Istio, and then using its various features with a demo microservices deployment.",
      Image: "https://i3.ytimg.com/vi/gauOI0O9fRM/hqdefault.jpg",
      Link: "https://www.youtube.com/watch?v=gauOI0O9fRM"
    },
    {
      Title: "Distributed Microservices Metrics and Tracing with Istio and OpenCensus",
      Description: "In this talk, I demo two open source projects, Istio and OpenCensus, that are based on years of production experience at Google and can significantly help you monitor and trace your distributed microservices.",
      Image: "https://i3.ytimg.com/vi/1wWfVqYb-5Y/hqdefault.jpg",
      Link: "https://www.youtube.com/watch?v=1wWfVqYb-5Y"
    },
    {
      Title: "Scalable Microservices with gRPC, Kubernetes, and Docker",
      Description: "A quick introduction to Docker and Kubernetes, and then a look into creating scalable APIs with gRPC. Live demo of a real time gRPC bidirectional streaming game as well!",
      Image: "https://i3.ytimg.com/vi/xsIwYL-N4vI/hqdefault.jpg",
      Link: "https://www.youtube.com/watch?v=xsIwYL-N4vI&t"
    },
    {
      Title: "gRPC vs REST? Why not both!",
      Description: "Look at the performance differences between gRPC and REST, and then see how you can easily use both together.",
      Image: "https://i3.ytimg.com/vi/sep9q2yR59Y/hqdefault.jpg",
      Link: "https://youtu.be/sep9q2yR59Y"
    },
    {
      Title: "Modern Secrets Management with Vault",
      Description: "As we move from monoliths to distributed microservices, storing secrets in a secure but still accessible way is definitely more of a challenge. In this talk, I give an overview of Vault and how it can dramatically simplify your secret management!",
      Image: "https://i3.ytimg.com/vi/tT2E3dyFZLU/hqdefault.jpg",
      Link: "https://www.youtube.com/watch?v=tT2E3dyFZLU"
    },
    {
      Title: "Serverless Peanut Butter and Jelly - GCP and Firebase",
      Description: "See how Firebase and Google Cloud can help you build a fully serverless backend in record time. Complete with live demo!",
      Image: "https://i3.ytimg.com/vi/vM8M0ikfXRY/hqdefault.jpg",
      Link: "https://www.youtube.com/watch?v=vM8M0ikfXRY"
    },
    {
      Title: "Supercharging Firebase with Google Cloud Platform",
      Description: "Learn how to create amazing experiences in a snap with the Firebase realtime database and Google Cloud's Machine Learning APIs. We recreate the viral Twitch Plays Pokemon phonomena with a ML twist!",
      Image: "https://i3.ytimg.com/vi/wOGfZ_aLGqM/hqdefault.jpg",
      Link: "https://www.youtube.com/watch?v=wOGfZ_aLGqM"
    },
    {
      Title: "Running MongoDB with containers in Kubernetes with only a little hacking",
      Description: "See how you can run databases in Kubernetes using StatefullSets, and have Kubernetes do the hard stuff for you.",
      Image: "https://i3.ytimg.com/vi/m8anzXcP-J8/hqdefault.jpg",
      Link: "https://www.youtube.com/watch?v=m8anzXcP-J8"
    },
    {
      Title: "World Scale Microservices",
      Description: "Really cool talk where I deploy a full microservice stack around the world, including stateless and stateful (databases in containers!) services federated over multiple data centers with a global control plane!",
      Image: "https://i3.ytimg.com/vi/kmPBm-TQBSE/hqdefault.jpg",
      Link: "https://youtu.be/kmPBm-TQBSE"
    }
  ],
  Posts: [
    {
      Title: "Kubernetes NodePort vs LoadBalancer vs Ingress? When should I use what?",
      Description: "Learn about the different ways to expose your Kubernetes services, and when to use which",
      Image: "https://cdn-images-1.medium.com/max/1200/1*CdyUtG-8CfGu2oFC5s0KwA.png",
      Link: "https://medium.com/google-cloud/kubernetes-nodeport-vs-loadbalancer-vs-ingress-when-should-i-use-what-922f010849e0",
      Date: "2018-03-11"
    },
    {
      Title: "Get THREE times the capacity for your Kubernetes Cluster for FREE!",
      Description: "See how Preemtible VMs can dramatically cut your GKE costs without sacrificing performance or reliability",
      Image: "https://cdn-images-1.medium.com/max/800/1*OzX1Ph1h40P_eTMjnLjUyw.png",
      Link: "https://medium.com/swlh/get-three-times-the-capacity-for-your-kubernetes-cluster-for-free-too-good-to-be-true-6f0c3032c296",
      Date: "2018-11-08"
    },
    {
      Title: "No localhost? No problem! Using Google Cloud Shell as my full time development environment.",
      Description: "Developing with just a web browser is a reality thanks to Google Cloud Shell! Super convenient and easy to use, with a lot of powerful features.",
      Image: "https://i.imgur.com/qvT0XS7.png",
      Link: "https://medium.com/google-cloud/no-localhost-no-problem-using-google-cloud-shell-as-my-full-time-development-environment-22d5a1942439",
      Date: "2018-06-26"
    },
    {
      Title: "Callbacks, Promises and Async/Await",
      Description: "Asynchronous code in JavaScript can be confusing. Using Promises and Async/Await can make it much nicer!",
      Image: "https://s3.amazonaws.com/media-p.slid.es/thumbnails/1f63654fed63553807ba1609198c788d/thumb.jpg?323253240",
      Link: "https://medium.com/front-end-weekly/callbacks-promises-and-async-await-ad4756e01d90",
      Date: "2018-01-10"
    },
    {
      Title: "Kubernetes ConfigMaps and Secrets",
      Description: "Use Kubernetes ConfigMaps and Secrets to store and access dynamic information and keys inside your apps",
      Image: "https://cdn-images-1.medium.com/max/2000/1*W6fl4ve9pzAHHDlQmep08g.png",
      Link: "https://medium.com/google-cloud/kubernetes-configmaps-and-secrets-68d061f7ab5b",
      Date: "2017-07-13"
    },
    {
      Title: "Three Simple Steps to Save Costs when Prototyping with App Engine Flexible Environment",
      Description: "See how you can save money when getting started with the App Engine Flexible Environment",
      Image: "https://miro.medium.com/max/616/1*VHYGqjhONSJ20pRlIUbg7w.png",
      Link: "https://medium.com/google-cloud/three-simple-steps-to-save-costs-when-prototyping-with-app-engine-flexible-environment-104fc6736495",
      Date: "2016-06-28"
    },
    {
      Title: "Sharing Docker Containers in Google Container Registry",
      Description: "Did you know you can share containers between projects? Learn how!",
      Image: "https://i2.wp.com/blog.docker.com/wp-content/uploads/2015/11/logo-title-final-registry-2.png?ssl=1",
      Link: "https://medium.com/google-cloud/sharing-docker-containers-in-google-container-registry-1e816b88eae9",
      Date: "2016-09-09"
    },
    {
      Title: "Service Discovery and Configuration on Google Cloud Platform — Spoiler: It's built in!",
      Description: "Use the Google Cloud Metadata service to easily store service discovery and configuration information for your apps",
      Image: "https://cdn-images-1.medium.com/max/2000/1*fLzBAtTHnG-dR8LEedAHrQ.png",
      Link: "https://medium.com/google-cloud/service-discovery-and-configuration-on-google-cloud-platform-spoiler-it-s-built-in-c741eef6fec2",
      Date: "2016-01-07"
    },
    {
      Title: "Developing for Arduino with Docker and Johnny-Five on MacOS",
      Description: "Docker is great, but it's hard to make it work with USB devices like the Arduino on MacOS. With a few clicks, you can make it work!",
      Image: "https://cdn-images-1.medium.com/max/1200/1*GvT8GiMB-0S9aK5CN91IHg.png",
      Link: "https://medium.com/google-cloud/developing-for-arduino-with-docker-and-johnny-five-on-osx-cc6813ae6e9d",
      Date: "2015-12-23"
    }
  ],
  Videos: [
    {
      Title: "Kubernetes Best Practices",
      Description: "Video series helping you get the most from your Kubernetes and GKE clusters. Learn best practices, tips and tricks, and optimization strategies.",
      Image: "https://i3.ytimg.com/vi/ajbC1yTW2x0/hqdefault.jpg",
      Link: "https://www.youtube.com/playlist?list=PLIivdWyY5sqL3xfXz5xJvwzFW_tlQB_GB"
    },
    {
      Title: "Testing Out Tools",
      Description: "Video series where I try out various Developer and DevOps tools and platforms by walking through them for first time and give you my first impressions.",
      Image: "https://i3.ytimg.com/vi/JUFIF9QMN9M/hqdefault.jpg",
      Link: "https://www.youtube.com/channel/UCTR0FfGDPoym_a3xcXYBdjg"
    },
    {
      Title: "Google Datacenter 360° Tour",
      Description: "I go behind the scenes at a Google Datacenter! Super cool, VR headset recommended.",
      Image: "https://i3.ytimg.com/vi/zDAYZU4A3w0/hqdefault.jpg",
      Link: "https://youtu.be/zDAYZU4A3w0"
    }
  ]
};

export const aboutText = `Sandeep started coding and creating websites when he was 12 and hasn't stopped. He is passionate about building easy-to-use products people love. Before Google, he founded an IoT startup in agriculture and developed educational HTML5 games. At Google, Sandeep's goal is to make cloud easy and help developers create the next big thing. He works on cloud native solutions such as Docker, Kubernetes, gRPC, and Istio. Sandeep loves video games, making music, and martial arts, and has Bachelors in Marketing and Computer Science from the University of Richmond.`;

