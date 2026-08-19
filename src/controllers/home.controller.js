function homePingController(req, res) {
  //collect the request

  // send it to service layer

  //and then prepare and send response

  console.log("Home Controller called");

  return res.json({ msg: "OK" });
}

module.exports = homePingController;
